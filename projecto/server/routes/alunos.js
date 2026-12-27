import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import verificarToken from '../middleware/autenticacao.js';

const router = express.Router();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ficheiroAlunos = path.join(__dirname, '../data/alunos.json');
const ficheiroEstrutura = path.join(__dirname, '../data/estrutura.json');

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
        res.json(lerJson(ficheiroAlunos).map(a => comTurma(a, estrutura)));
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

        res.json(comTurma(aluno, lerJson(ficheiroEstrutura)));
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao consultar o aluno.' });
    }
});

// Registar um aluno
router.post('/', (req, res) => {
    try {
        const campo = valor => (typeof valor === 'string' ? valor.trim() : '');
        const corpo = req.body || {};

        const aluno = {
            identificador: campo(corpo.identificador),
            nome: campo(corpo.nome),
            dataNascimento: campo(corpo.dataNascimento),
            turmaId: campo(corpo.turmaId)
        };

        if (Object.values(aluno).some(valor => !valor)) {
            return res.status(400).json({ mensagem: 'Preencha todos os campos obrigatórios.' });
        }

        if (!/^[A-Za-z0-9-]+$/.test(aluno.identificador)) {
            return res.status(400).json({
                mensagem: 'O identificador só pode ter letras, números e hífenes.'
            });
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

        alunos.push(aluno);
        fs.writeFileSync(ficheiroAlunos, JSON.stringify(alunos, null, 2));

        res.status(201).json({ mensagem: 'Aluno registado com sucesso.', aluno });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao registar o aluno.' });
    }
});

export default router;
