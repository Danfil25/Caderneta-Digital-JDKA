
import express from 'express';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import verificarToken from '../middleware/autenticacao.js';

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const caminhoFicheiro = path.join(
    __dirname,
    '../data/utilizadores.json'
);

// Verificar se o utilizador é Administrador
function verificarAdministrador(req, res, next) {
    if (req.utilizador.perfil !== 'Administrador') {
        return res.status(403).json({
            mensagem: 'Acesso permitido apenas ao Administrador.'
        });
    }

    next();
}

// Ler os utilizadores
function lerUtilizadores() {
    const conteudo = fs.readFileSync(caminhoFicheiro, 'utf-8');
    return JSON.parse(conteudo);
}

// Listar utilizadores
router.get('/', verificarToken, verificarAdministrador, (req, res) => {
    try {
        const dados = lerUtilizadores();

        const utilizadores = dados.utilizadores.map(({ password, ...user }) => user);

        return res.status(200).json({ utilizadores });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar os utilizadores.'
        });
    }
});

// Cadastrar utilizador
router.post('/', verificarToken, verificarAdministrador, async (req, res) => {
    try {
        const { nome, username, password, perfil } = req.body;

        if (!nome || !username || !password || !perfil) {
            return res.status(400).json({
                mensagem: 'Preencha todos os campos.'
            });
        }

        const perfisPermitidos = [
            'Coordenador',
            'Director',
            'Administrador'
        ];

        if (!perfisPermitidos.includes(perfil)) {
            return res.status(400).json({
                mensagem: 'Perfil inválido.'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                mensagem: 'A palavra-passe deve ter pelo menos 8 caracteres.'
            });
        }

        const dados = lerUtilizadores();

        const existe = dados.utilizadores.some(
            user => user.username.toLowerCase() === username.trim().toLowerCase()
        );

        if (existe) {
            return res.status(409).json({
                mensagem: 'Este nome de utilizador já existe.'
            });
        }

        const senhaHash = await bcrypt.hash(password, 10);

        const novoUtilizador = {
            id: Date.now(),
            nome: nome.trim(),
            username: username.trim(),
            password: senhaHash,
            perfil,
            ativo: true
        };

        dados.utilizadores.push(novoUtilizador);

        fs.writeFileSync(
            caminhoFicheiro,
            JSON.stringify(dados, null, 2),
            'utf-8'
        );

        return res.status(201).json({
            mensagem: 'Utilizador cadastrado com sucesso.',
            utilizador: {
                id: novoUtilizador.id,
                nome: novoUtilizador.nome,
                username: novoUtilizador.username,
                perfil: novoUtilizador.perfil,
                ativo: novoUtilizador.ativo
            }
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: 'Erro ao cadastrar utilizador.'
        });
    }
});

export default router;
