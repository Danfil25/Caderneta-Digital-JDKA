import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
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

const CHAVE_SECRETA = process.env.JWT_SECRET;

// Rota de login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                mensagem: 'Preencha o username e a palavra-passe.'
            });
        }

        const dados = JSON.parse(
            fs.readFileSync(caminhoFicheiro, 'utf-8')
        );

        const utilizador = dados.utilizadores.find(
            user => user.username === username
        );

        if (!utilizador) {
            return res.status(401).json({
                mensagem: 'Credenciais inválidas.'
            });
        }

        if (!utilizador.ativo) {
            return res.status(403).json({
                mensagem: 'Esta conta está desactivada.'
            });
        }

        const senhaValida = await bcrypt.compare(
            password,
            utilizador.password
        );

        if (!senhaValida) {
            return res.status(401).json({
                mensagem: 'Credenciais inválidas.'
            });
        }

        const token = jwt.sign(
            {
                id: utilizador.id,
                username: utilizador.username,
                perfil: utilizador.perfil
            },
            CHAVE_SECRETA,
            { expiresIn: '2h' }
        );

        return res.status(200).json({
            mensagem: 'Autenticação realizada com sucesso.',
            token,
            utilizador: {
                id: utilizador.id,
                nome: utilizador.nome,
                username: utilizador.username,
                perfil: utilizador.perfil
            }
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: 'Erro interno ao efectuar login.'
        });
    }
});
// Rota protegida para consultar o perfil
router.get('/perfil', verificarToken, (req, res) => {
    res.status(200).json({
        mensagem: 'Acesso autorizado.',
        utilizador: req.utilizador
    });
});

export default router;