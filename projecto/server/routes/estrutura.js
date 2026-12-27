import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import verificarToken from '../middleware/autenticacao.js';

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ficheiroDados = path.join(__dirname, '../data/estrutura.json');

const tiposPermitidos = ['turnos', 'cursos', 'classes', 'turmas'];

function lerDados() {
    return JSON.parse(fs.readFileSync(ficheiroDados, 'utf8'));
}

function guardarDados(dados) {
    fs.writeFileSync(ficheiroDados, JSON.stringify(dados, null, 2));
}

function verificarCoordenador(req, res, next) {
    if (req.utilizador.perfil !== 'Coordenador') {
        return res.status(403).json({
            mensagem: 'Acesso permitido apenas ao Coordenador.'
        });
    }

    next();
}

router.use(verificarToken, verificarCoordenador);

// Consultar toda a estrutura escolar
router.get('/', (req, res) => {
    try {
        res.json(lerDados());
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao consultar a estrutura escolar.' });
    }
});

// Registar um novo elemento
router.post('/:tipo', (req, res) => {
    try {
        const { tipo } = req.params;
        const { designacao, cursoId, classeId, turnoId } = req.body;

        if (!tiposPermitidos.includes(tipo)) {
            return res.status(400).json({ mensagem: 'Tipo de registo inválido.' });
        }

        if (!designacao || !designacao.trim()) {
            return res.status(400).json({ mensagem: 'A designação é obrigatória.' });
        }

        const dados = lerDados();

        const duplicado = dados[tipo].some(
            item => item.designacao.toLowerCase() === designacao.trim().toLowerCase()
        );

        if (duplicado) {
            return res.status(409).json({ mensagem: 'Já existe um registo com essa designação.' });
        }

        if (tipo === 'turmas') {
            if (!cursoId || !classeId || !turnoId) {
                return res.status(400).json({
                    mensagem: 'A turma deve estar associada a um curso, classe e turno.'
                });
            }

            if (
                !dados.cursos.some(item => item.id === cursoId) ||
                !dados.classes.some(item => item.id === classeId) ||
                !dados.turnos.some(item => item.id === turnoId)
            ) {
                return res.status(400).json({
                    mensagem: 'O curso, a classe ou o turno seleccionado não existe.'
                });
            }
        }

        const novoRegisto = {
            id: Date.now().toString(),
            designacao: designacao.trim()
        };

        if (tipo === 'turmas') {
            novoRegisto.cursoId = cursoId;
            novoRegisto.classeId = classeId;
            novoRegisto.turnoId = turnoId;
        }

        dados[tipo].push(novoRegisto);
        guardarDados(dados);

        res.status(201).json({
            mensagem: 'Registo criado com sucesso.',
            registo: novoRegisto
        });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao criar o registo.' });
    }
});

// Editar um registo
router.put('/:tipo/:id', (req, res) => {
    try {
        const { tipo, id } = req.params;
        const { designacao, cursoId, classeId, turnoId } = req.body;

        if (!tiposPermitidos.includes(tipo)) {
            return res.status(400).json({ mensagem: 'Tipo de registo inválido.' });
        }

        if (!designacao || !designacao.trim()) {
            return res.status(400).json({ mensagem: 'A designação é obrigatória.' });
        }

        const dados = lerDados();
        const registo = dados[tipo].find(item => item.id === id);

        if (!registo) {
            return res.status(404).json({ mensagem: 'Registo não encontrado.' });
        }

        const duplicado = dados[tipo].some(
            item => item.id !== id &&
                item.designacao.toLowerCase() === designacao.trim().toLowerCase()
        );

        if (duplicado) {
            return res.status(409).json({ mensagem: 'Já existe outro registo com essa designação.' });
        }

        if (tipo === 'turmas') {
            if (!cursoId || !classeId || !turnoId) {
                return res.status(400).json({
                    mensagem: 'A turma deve estar associada a um curso, classe e turno.'
                });
            }

            if (
                !dados.cursos.some(item => item.id === cursoId) ||
                !dados.classes.some(item => item.id === classeId) ||
                !dados.turnos.some(item => item.id === turnoId)
            ) {
                return res.status(400).json({
                    mensagem: 'O curso, a classe ou o turno seleccionado não existe.'
                });
            }

            registo.cursoId = cursoId;
            registo.classeId = classeId;
            registo.turnoId = turnoId;
        }

        registo.designacao = designacao.trim();

        guardarDados(dados);

        res.json({
            mensagem: 'Registo actualizado com sucesso.',
            registo
        });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao actualizar o registo.' });
    }
});

// Eliminar um registo
router.delete('/:tipo/:id', (req, res) => {
    try {
        const { tipo, id } = req.params;

        if (!tiposPermitidos.includes(tipo)) {
            return res.status(400).json({ mensagem: 'Tipo de registo inválido.' });
        }

        const dados = lerDados();
        const indice = dados[tipo].findIndex(item => item.id === id);

        if (indice === -1) {
            return res.status(404).json({ mensagem: 'Registo não encontrado.' });
        }

        if (tipo !== 'turmas') {
            const dependencia = dados.turmas.some(turma => {
                if (tipo === 'cursos') return turma.cursoId === id;
                if (tipo === 'classes') return turma.classeId === id;
                if (tipo === 'turnos') return turma.turnoId === id;
                return false;
            });

            if (dependencia) {
                return res.status(409).json({
                    mensagem: 'Não é possível eliminar: existem turmas associadas a este registo.'
                });
            }
        }

        if (tipo === 'turmas') {
            const alunos = JSON.parse(
                fs.readFileSync(path.join(__dirname, '../data/alunos.json'), 'utf8')
            );

            if (alunos.some(aluno => aluno.turmaId === id)) {
                return res.status(409).json({
                    mensagem: 'Não é possível eliminar: existem alunos associados a esta turma.'
                });
            }
        }

        dados[tipo].splice(indice, 1);
        guardarDados(dados);

        res.json({ mensagem: 'Registo eliminado com sucesso.' });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao eliminar o registo.' });
    }
});

export default router;