CREATE TYPE status_os AS ENUM ('ABERTA','EM_ANDAMENTO','AGUARDANDO_PECA','AGUARDANDO_APROVACAO','CONCLUIDA','CANCELADA');
CREATE TYPE prioridade AS ENUM ('BAIXA','MEDIA','ALTA','CRITICA');
CREATE TYPE criticidade AS ENUM ('P1','P2','P3','P4');

CREATE TABLE IF NOT EXISTS equipamentos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(120) NOT NULL,
  tag VARCHAR(60) NOT NULL UNIQUE,
  setor VARCHAR(120),
  fabricante VARCHAR(120),
  modelo VARCHAR(120),
  data_instalacao DATE,
  criticidade criticidade NOT NULL DEFAULT 'P3',
  meta JSONB,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT now(),
  atualizado_em TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ordens_servico (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  numero BIGINT GENERATED ALWAYS AS IDENTITY UNIQUE,
  equipamento_id UUID NOT NULL REFERENCES equipamentos(id) ON DELETE RESTRICT,
  status status_os NOT NULL DEFAULT 'ABERTA',
  prioridade prioridade NOT NULL DEFAULT 'MEDIA',
  titulo TEXT,
  descricao TEXT,
  prevista_inicio TIMESTAMPTZ,
  prevista_fim TIMESTAMPTZ,
  concluida_em TIMESTAMPTZ,
  custos JSONB,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT now(),
  atualizado_em TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_equipamentos_tag ON equipamentos(tag);
CREATE INDEX IF NOT EXISTS idx_os_status ON ordens_servico(status);
CREATE INDEX IF NOT EXISTS idx_os_prioridade ON ordens_servico(prioridade);

CREATE OR REPLACE FUNCTION set_updated_at() RETURNS TRIGGER AS $$
BEGIN
  NEW.atualizado_em = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_equips_updated ON equipamentos;
CREATE TRIGGER trg_equips_updated BEFORE UPDATE ON equipamentos
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_os_updated ON ordens_servico;
CREATE TRIGGER trg_os_updated BEFORE UPDATE ON ordens_servico
FOR EACH ROW EXECUTE FUNCTION set_updated_at();
