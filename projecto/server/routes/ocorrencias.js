import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import verificarToken from '../middleware/autenticacao.js';
import { campo } from '../utils/validacao.js';

const router = express.Router();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ficheiroOcorrencias = path.join(__dirname, '../data/ocorrencias.json');
const ficheiroAlunos = path.join(__dirname, '../data/alunos.json');
const ficheiroEstrutura = path.join(__dirname, '../data/estrutura.json');

function lerJson(ficheiro) {
    return JSON.parse(fs.readFileSync(ficheiro, 'utf8'));
}

// Troca os identificadores pelos dados dos alunos (nome e turma)
function completar(ocorrencia, alunos, estrutura) {
    return {
        ...ocorrencia,
        alunos: ocorrencia.alunoIds.map(id => {
            const aluno = alunos.find(a => a.identificador === id);
            const turma = estrutura.turmas.find(t => t.id === aluno?.turmaId);
            return {
                identificador: id,
                nome: aluno?.nome || 'Aluno não encontrado',
                turma: turma?.designacao || ''
            };
        })
    };
}

function verificarCoordenador(req, res, next) {
    if (req.utilizador.perfil !== 'Coordenador') {
        return res.status(403).json({ mensagem: 'Acesso permitido apenas ao Coordenador.' });
    }
    next();
}

router.use(verificarToken, verificarCoordenador);

// Lista de ocorrências. Com ?aluno=identificador, só as desse aluno
router.get('/', (req, res) => {
    try {
        const alunos = lerJson(ficheiroAlunos);
        const estrutura = lerJson(ficheiroEstrutura);
        const aluno = campo(req.query.aluno).toLowerCase();

        res.json(lerJson(ficheiroOcorrencias)
            .filter(o => !aluno || o.alunoIds.some(id => id.toLowerCase() === aluno))
            .sort((a, b) => b.data.localeCompare(a.data))
            .map(o => completar(o, alunos, estrutura)));
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao consultar as ocorrências.' });
    }
});

// Dados de uma ocorrência
router.get('/:id', (req, res) => {
    try {
        const ocorrencia = lerJson(ficheiroOcorrencias).find(o => o.id === req.params.id);

        if (!ocorrencia) {
            return res.status(404).json({ mensagem: 'Ocorrência não encontrada.' });
        }

        res.json(completar(ocorrencia, lerJson(ficheiroAlunos), lerJson(ficheiroEstrutura)));
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao consultar a ocorrência.' });
    }
});

// Registar uma ocorrência
router.post('/', (req, res) => {
    try {
        const corpo = req.body || {};
        const data = campo(corpo.data);
        const local = campo(corpo.local);
        const descricao = campo(corpo.descricao);
        const alunoIds = Array.isArray(corpo.alunoIds) ? [...new Set(corpo.alunoIds.map(campo))] : [];

        if (!data || !local || !descricao) {
            return res.status(400).json({ mensagem: 'Preencha a data, o local e a descrição.' });
        }

        const momento = new Date(data);
        const hoje = new Date();
        const hojeTexto = [hoje.getFullYear(), hoje.getMonth() + 1, hoje.getDate()]
            .map(n => String(n).padStart(2, '0')).join('-');

        if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || Number.isNaN(momento.getTime()) || data > hojeTexto) {
            return res.status(400).json({ mensagem: 'A data da ocorrência é inválida ou está no futuro.' });
        }

        if (!alunoIds.length) {
            return res.status(400).json({ mensagem: 'Associe pelo menos um aluno.' });
        }

        const alunos = lerJson(ficheiroAlunos);

        if (alunoIds.some(id => !alunos.some(a => a.identificador === id))) {
            return res.status(400).json({ mensagem: 'Um dos alunos seleccionados não existe.' });
        }

        const ocorrencias = lerJson(ficheiroOcorrencias);
        const ocorrencia = { id: Date.now().toString(), data, local, descricao, alunoIds };
        ocorrencias.push(ocorrencia);
        fs.writeFileSync(ficheiroOcorrencias, JSON.stringify(ocorrencias, null, 2));

        res.status(201).json({ mensagem: 'Ocorrência registada com sucesso.', ocorrencia });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao registar a ocorrência.' });
    }
});

export default router;
