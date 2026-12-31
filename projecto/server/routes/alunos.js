import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import verificarToken from '../middleware/autenticacao.js';
import { campo, limparTelefone, telefoneValido, emailValido, validarEncarregado } from '../utils/validacao.js';

const router = express.Router();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ficheiroAlunos = path.join(__dirname, '../data/alunos.json');
const ficheiroEstrutura = path.join(__dirname, '../data/estrutura.json');
const ficheiroEncarregados = path.join(__dirname, '../data/encarregados.json');

function lerJson(ficheiro) {
    return JSON.parse(fs.readFileSync(ficheiro, 'utf8'));
}

// Junta ao aluno os dados da turma (curso, classe e turno)
function comTurma(aluno, estrutura) {
    const turma = estrutura.turmas.find(t => t.id === aluno.turmaId);
    const nome = (lista, id) => lista.find(item => item.id === id)?.designacao || '';

    return {
        ...aluno,
        turma: turma ? {
            designacao: turma.designacao,
            curso: nome(estrutura.cursos, turma.cursoId),
            classe: nome(estrutura.classes, turma.classeId),
            turno: nome(estrutura.turnos, turma.turnoId)
        } : null
    };
}

// Junta ao aluno a turma e o encarregado de educação
function completar(aluno, estrutura, encarregados) {
    return {
        ...comTurma(aluno, estrutura),
        encarregado: encarregados.find(e => e.id === aluno.encarregadoId) || null
    };
}

function verificarCoordenador(req, res, next) {
    if (req.utilizador.perfil !== 'Coordenador') {
        return res.status(403).json({ mensagem: 'Acesso permitido apenas ao Coordenador.' });
    }
    next();
}

router.use(verificarToken, verificarCoordenador);

// Lista de alunos registados
router.get('/', (req, res) => {
    try {
        const estrutura = lerJson(ficheiroEstrutura);
        const encarregados = lerJson(ficheiroEncarregados);
        res.json(lerJson(ficheiroAlunos).map(a => completar(a, estrutura, encarregados)));
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao consultar os alunos.' });
    }
});

// Dados de um aluno
router.get('/:identificador', (req, res) => {
    try {
        const procurado = req.params.identificador.toLowerCase();
        const aluno = lerJson(ficheiroAlunos)
            .find(a => a.identificador.toLowerCase() === procurado);

        if (!aluno) {
            return res.status(404).json({ mensagem: 'Aluno não encontrado.' });
        }

        res.json(completar(aluno, lerJson(ficheiroEstrutura), lerJson(ficheiroEncarregados)));
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao consultar o aluno.' });
    }
});

// Registar um aluno
router.post('/', (req, res) => {
    try {
        const corpo = req.body || {};

        const aluno = {
            identificador: campo(corpo.identificador),
            nome: campo(corpo.nome),
            dataNascimento: campo(corpo.dataNascimento),
            turmaId: campo(corpo.turmaId),
            sexo: campo(corpo.sexo),
            bi: campo(corpo.bi).toUpperCase(),
            telefone: limparTelefone(corpo.telefone),
            email: campo(corpo.email)
        };

        const { email, ...obrigatorios } = aluno;

        if (Object.values(obrigatorios).some(valor => !valor)) {
            return res.status(400).json({ mensagem: 'Preencha todos os campos obrigatórios.' });
        }

        if (!/^[A-Za-z0-9-]+$/.test(aluno.identificador)) {
            return res.status(400).json({
                mensagem: 'O identificador só pode ter letras, números e hífenes.'
            });
        }

        if (!['Masculino', 'Feminino'].includes(aluno.sexo)) {
            return res.status(400).json({ mensagem: 'Seleccione o sexo do aluno.' });
        }

        if (!/^\d{9}[A-Z]{2}\d{3}$/.test(aluno.bi)) {
            return res.status(400).json({
                mensagem: 'O BI deve ter 9 algarismos, 2 letras e 3 algarismos (ex.: 000000000LA000).'
            });
        }

        if (!telefoneValido(aluno.telefone)) {
            return res.status(400).json({ mensagem: 'O telefone deve ter 9 algarismos e começar por 9.' });
        }

        if (email && !emailValido(email)) {
            return res.status(400).json({ mensagem: 'O email é inválido.' });
        }

        const data = new Date(aluno.dataNascimento);

        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(aluno.dataNascimento) ||
            Number.isNaN(data.getTime()) ||
            data.toISOString().slice(0, 10) !== aluno.dataNascimento ||
            data > new Date()
        ) {
            return res.status(400).json({ mensagem: 'A data de nascimento é inválida.' });
        }

        const estrutura = lerJson(ficheiroEstrutura);

        if (!estrutura.turmas.some(t => t.id === aluno.turmaId)) {
            return res.status(400).json({ mensagem: 'A turma seleccionada não existe.' });
        }

        const alunos = lerJson(ficheiroAlunos);

        if (alunos.some(a => a.identificador.toLowerCase() === aluno.identificador.toLowerCase())) {
            return res.status(409).json({ mensagem: 'Já existe um aluno com esse identificador.' });
        }

        if (alunos.some(a => a.bi === aluno.bi)) {
            return res.status(409).json({ mensagem: 'Já existe um aluno com esse número de BI.' });
        }

        // Encarregado opcional: um já registado ({ id }) ou um novo.
        // Tudo é validado antes de gravar qualquer ficheiro
        const pedido = corpo.encarregado;
        let novoEncarregado = null;
        let encarregados = [];

        if (pedido) {
            encarregados = lerJson(ficheiroEncarregados);

            if (campo(pedido.id)) {
                if (!encarregados.some(e => e.id === campo(pedido.id))) {
                    return res.status(400).json({ mensagem: 'O encarregado seleccionado não existe.' });
                }
                aluno.encarregadoId = campo(pedido.id);
            } else {
                const { dados, estado, mensagem } = validarEncarregado(pedido, encarregados);

                if (!dados) {
                    return res.status(estado).json({ mensagem });
                }

                novoEncarregado = { id: Date.now().toString(), ...dados };
                aluno.encarregadoId = novoEncarregado.id;
            }
        }

        if (novoEncarregado) {
            encarregados.push(novoEncarregado);
            fs.writeFileSync(ficheiroEncarregados, JSON.stringify(encarregados, null, 2));
        }

        alunos.push(aluno);
        fs.writeFileSync(ficheiroAlunos, JSON.stringify(alunos, null, 2));

        res.status(201).json({ mensagem: 'Aluno registado com sucesso.', aluno });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao registar o aluno.' });
    }
});

// Associar, trocar ou retirar o encarregado de um aluno
router.put('/:identificador/encarregado', (req, res) => {
    try {
        const alunos = lerJson(ficheiroAlunos);
        const aluno = alunos.find(a => a.identificador === req.params.identificador);

        if (!aluno) {
            return res.status(404).json({ mensagem: 'Aluno não encontrado.' });
        }

        const encarregadoId = campo(req.body?.encarregadoId);

        if (encarregadoId && !lerJson(ficheiroEncarregados).some(e => e.id === encarregadoId)) {
            return res.status(400).json({ mensagem: 'O encarregado seleccionado não existe.' });
        }

        if (encarregadoId) aluno.encarregadoId = encarregadoId;
        else delete aluno.encarregadoId;

        fs.writeFileSync(ficheiroAlunos, JSON.stringify(alunos, null, 2));

        res.json({ mensagem: encarregadoId ? 'Encarregado associado ao aluno.' : 'Associação removida.' });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao associar o encarregado.' });
    }
});

export default router;
