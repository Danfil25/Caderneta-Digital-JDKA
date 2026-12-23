
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';

if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET não definida. Verifique o ficheiro .env.');
}

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.json({
        mensagem: 'Servidor da Caderneta Digital está activo!'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor activo em http://localhost:${PORT}`);
});
