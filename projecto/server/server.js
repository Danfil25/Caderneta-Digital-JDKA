
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import utilizadoresRoutes from './routes/utilizadores.js';
import estruturaRoutes from './routes/estrutura.js';
import alunosRoutes from './routes/alunos.js';
import encarregadosRoutes from './routes/encarregados.js';
import ocorrenciasRoutes from './routes/ocorrencias.js';

if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET não definida. Verifique o ficheiro .env.');
}

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/utilizadores', utilizadoresRoutes);
app.use('/api/estrutura', estruturaRoutes);
app.use('/api/alunos', alunosRoutes);
app.use('/api/encarregados', encarregadosRoutes);
app.use('/api/ocorrencias', ocorrenciasRoutes);

app.get('/', (req, res) => {
    res.json({
        mensagem: 'Servidor da Caderneta Digital está activo!'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor activo em http://localhost:${PORT}`);
});
