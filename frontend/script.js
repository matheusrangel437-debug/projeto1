const API_URL = 'http://localhost:3000/alunos';
const form = document.getElementById('form-aluno');
const lista = document.getElementById('lista-alunos');
const mensagem = document.getElementById('mensagem');
// 1) Buscar os alunos no backend (GET) e mostrar na tabela
async function carregarAlunos() {
try {
const resposta = await fetch(API_URL);
const alunos = await resposta.json();
lista.innerHTML = '';
if (alunos.length === 0) {
lista.innerHTML = '<tr><td colspan="4">Nenhum aluno cadastrado.</td></tr>';
return;
}
alunos.forEach((aluno) => {



const linha = document.createElement('tr');
// textContent evita que algum texto digitado vire HTML (segurança)
[aluno.id, aluno.nome, aluno.email, aluno.curso].forEach((valor) => {
const celula = document.createElement('td');
celula.textContent = valor;
linha.appendChild(celula);
});
lista.appendChild(linha);
});
} catch (erro) {
lista.innerHTML = '<tr><td colspan="4">Não foi possível conectar ao servidor.</td></tr>';
}
}
// 2) Enviar um novo aluno para o backend (POST)
form.addEventListener('submit', async (evento) => {
evento.preventDefault(); // impede a página de recarregar
const aluno = {
nome: document.getElementById('nome').value.trim(),
email: document.getElementById('email').value.trim(),
curso: document.getElementById('curso').value.trim(),
};
try {
const resposta = await fetch(API_URL, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(aluno),
});
const dados = await resposta.json();
if (!resposta.ok) {
mostrarMensagem(dados.erro, 'erro');
return;
}
mostrarMensagem('Aluno cadastrado com sucesso!', 'sucesso');
form.reset();
carregarAlunos(); // atualiza a tabela
} catch (erro) {
mostrarMensagem('Erro de conexão com o servidor.', 'erro');
}
});
function mostrarMensagem(texto, tipo) {
mensagem.textContent = texto;
mensagem.className = tipo;
}
// Carrega a lista assim que a página abre
carregarAlunos();