CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('Operacional','Gestão','Terceiro')),
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  "empresaTerceira" VARCHAR(120),
  "criadoEm" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
