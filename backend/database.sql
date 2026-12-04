CREATE DATABASE IF NOT EXISTS escola_db;
USE escola_db;
CREATE TABLE IF NOT EXISTS alunos (
id INT AUTO_INCREMENT PRIMARY KEY,
nome VARCHAR(100) NOT NULL,
email VARCHAR(100) NOT NULL UNIQUE,
curso VARCHAR(100) NOT NULL,
criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Dados de exemplo (opcional)
INSERT INTO alunos (nome, email, curso) VALUES


('Ana Souza', 'ana@email.com', 'Desenvolvimento de Sistemas'),
('Bruno Lima', 'bruno@email.com', 'Redes de Computadores');