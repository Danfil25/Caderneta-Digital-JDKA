import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import verificarToken from '../middleware/autenticacao.js';
import { campo, validarEncarregado } from '../utils/validacao.js';

const router = express.Router();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ficheiroEncarregados = path.join(__dirname, '../data/encarregados.json');
const ficheiroAlunos = path.join(__dirname, '../data/alunos.json');

function lerJson(ficheiro) {
    return JSON.parse(fs.readFileSync(ficheiro, 'utf8'));
}

function gravarJson(ficheiro, dados) {
    fs.writeFileSync(ficheiro, JSON.stringify(dados, null, 2));
}

// Junta ao encarregado os alunos pelos quais é responsável
function comAlunos(encarregado, alunos) {
    return {
        ...encarregado,
        alunos: alunos
            .filter(a => a.encarregadoId === encarregado.id)
            .map(a => ({ identificador: a.identificador, nome: a.nome }))
    };
}

function verificarCoordenador(req, res, next) {
    if (req.utilizador.perfil !== 'Coordenador') {
        return res.status(403).json({ mensagem: 'Acesso permitido apenas ao Coordenador.' });
    }
    next();
}

router.use(verificarToken, verificarCoordenador);

// Lista de encarregados registados
router.get('/', (req, res) => {
    try {
        const alunos = lerJson(ficheiroAlunos);
        res.json(lerJson(ficheiroEncarregados).map(e => comAlunos(e, alunos)));
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao consultar os encarregados.' });
    }
});

// Registar (POST) ou actualizar (PUT). O aluno a associar é opcional
function guardar(req, res) {
    try {
        const corpo = req.body || {};
        const encarregados = lerJson(ficheiroEncarregados);
        const id = req.params.id;
        const existente = encarregados.find(e => e.id === id);

        if (id && !existente) {
            return res.status(404).json({ mensagem: 'Encarregado não encontrado.' });
        }

        const { dados, estado, mensagem } = validarEncarregado(corpo, encarregados, id);

        if (!dados) {
            return res.status(estado).json({ mensagem });
        }

        const alunos = lerJson(ficheiroAlunos);
        const alunoId = campo(corpo.alunoId);
        const aluno = alunos.find(a => a.identificador === alunoId);

        if (alunoId && !aluno) {
            return res.status(400).json({ mensagem: 'O aluno seleccionado não existe.' });
        }

        const encarregado = existente
            ? Object.assign(existente, dados)
            : { id: Date.now().toString(), ...dados };

        if (!existente) encarregados.push(encarregado);
        gravarJson(ficheiroEncarregados, encarregados);

        if (aluno) {
            aluno.encarregadoId = encarregado.id;
            gravarJson(ficheiroAlunos, alunos);
        }

        res.status(existente ? 200 : 201).json({
            mensagem: existente ? 'Encarregado actualizado com sucesso.' : 'Encarregado registado com sucesso.',
            encarregado: comAlunos(encarregado, alunos)
        });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao guardar o encarregado.' });
    }
}

router.post('/', guardar);
router.put('/:id', guardar);

export default router;
