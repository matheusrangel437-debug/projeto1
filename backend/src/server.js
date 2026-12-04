require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./db');
const app = express();
// Middlewares
app.use(cors()); // permite que o front (outra origem) acesse a API
app.use(express.json()); // permite ler JSON enviado no corpo da requisição
// Rota de teste

app.get('/', (req, res) => {
res.json({ mensagem: 'API funcionando!' });
});
// GET /alunos -> lista todos os alunos
app.get('/alunos', async (req, res) => {
try {
const [linhas] = await pool.query('SELECT * FROM alunos ORDER BY id DESC');
res.json(linhas);
} catch (erro) {
console.error(erro);
res.status(500).json({ erro: 'Erro ao buscar alunos' });
}
});
// POST /alunos -> insere um novo aluno
app.post('/alunos', async (req, res) => {
const { nome, email, curso } = req.body;
if (!nome || !email || !curso) {
return res.status(400).json({ erro: 'Preencha nome, email e curso' });
}
try {
// Os "?" evitam SQL Injection
const [resultado] = await pool.query(
'INSERT INTO alunos (nome, email, curso) VALUES (?, ?, ?)',
[nome, email, curso]
);
res.status(201).json({ id: resultado.insertId, nome, email, curso });
} catch (erro) {
if (erro.code === 'ER_DUP_ENTRY') {
return res.status(409).json({ erro: 'Este e-mail já está cadastrado' });
}
console.error(erro);
res.status(500).json({ erro: 'Erro ao cadastrar aluno' });
}
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
console.log(`Servidor rodando em http://localhost:${PORT}`);
});