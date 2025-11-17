-- itens da OS
CREATE TYPE tipo_item AS ENUM ('PECA','SERVICO');

CREATE TABLE IF NOT EXISTS os_itens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  os_id UUID NOT NULL REFERENCES ordens_servico(id) ON DELETE CASCADE,
  tipo tipo_item NOT NULL,
  descricao VARCHAR(240) NOT NULL,
  qtd NUMERIC(12,3) NOT NULL CHECK (qtd > 0),
  valor_unit NUMERIC(12,2) NOT NULL CHECK (valor_unit >= 0),
  total NUMERIC(14,2) GENERATED ALWAYS AS (qtd * valor_unit) STORED,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_os_itens_os_id ON os_itens(os_id);

-- visão de totais por OS
CREATE OR REPLACE VIEW v_os_totais AS
SELECT
  os_id,
  COALESCE(SUM(CASE WHEN tipo='PECA' THEN total END),0)::NUMERIC(14,2) AS total_pecas,
  COALESCE(SUM(CASE WHEN tipo='SERVICO' THEN total END),0)::NUMERIC(14,2) AS total_servicos,
  COALESCE(SUM(total),0)::NUMERIC(14,2) AS total_geral
FROM os_itens
GROUP BY os_id;
