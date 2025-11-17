CREATE TABLE IF NOT EXISTS os_anexos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  os_id UUID NOT NULL REFERENCES ordens_servico(id) ON DELETE CASCADE,
  original_name VARCHAR(255) NOT NULL,
  mime_type VARCHAR(128) NOT NULL,
  file_path TEXT NOT NULL,      -- caminho absoluto no host
  file_size BIGINT NOT NULL,    -- bytes
  criado_em TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_os_anexos_os_id ON os_anexos(os_id);
