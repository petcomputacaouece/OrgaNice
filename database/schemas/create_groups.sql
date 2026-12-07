CREATE TABLE grupos (
	id serial PRIMARY KEY,
	nome VARCHAR(100) NOT NULL,
	codigo VARCHAR(100) NOT NULL
);

CREATE TABLE grupo_membros (
	grupo_id INT NOT NULL REFERENCES grupos(id) ON DELETE CASCADE,
	usuario_id INT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
	papel VARCHAR(20) NOT NULL DEFAULT 'petiano',
	PRIMARY KEY (grupo_id, usuario_id)
);
