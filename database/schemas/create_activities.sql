CREATE TABLE atividades (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    grupo_id INT NOT NULL REFERENCES grupos(id) ON DELETE CASCADE,
    descricao TEXT
);

CREATE TABLE coordenacao_atividade (
    atividade_id INT NOT NULL REFERENCES atividades(id) ON DELETE CASCADE,
    usuario_id INT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    papel VARCHAR(50) DEFAULT 'coordenador',
    entrou_em TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY (atividade_id, usuario_id)
);