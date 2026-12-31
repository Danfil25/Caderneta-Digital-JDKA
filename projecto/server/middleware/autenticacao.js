
import jwt from 'jsonwebtoken';

const CHAVE_SECRETA = process.env.JWT_SECRET;

function verificarToken(req, res, next) {
    const cabecalho = req.headers.authorization;

    if (!cabecalho || !cabecalho.startsWith('Bearer ')) {
        return res.status(401).json({
            mensagem: 'Acesso negado. Token não fornecido.'
        });
    }

    const token = cabecalho.split(' ')[1];

    try {
        const dados = jwt.verify(token, CHAVE_SECRETA);

        req.utilizador = dados;

        next();

    } catch (erro) {
        return res.status(401).json({
            mensagem: 'Token inválido ou expirado.'
        });
    }
}

export default verificarToken;
