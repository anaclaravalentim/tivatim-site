-- Banco de produtos da Tivatim.
-- Compartilhado entre o site e o catálogo / revista eletrônica.
CREATE TABLE IF NOT EXISTS products (
  id          TEXT PRIMARY KEY,
  title       TEXT NOT NULL,
  category    TEXT NOT NULL CHECK (category IN ('informatica', 'audio-video', 'telefonia')),
  badge       TEXT CHECK (badge IN ('destaque', 'pronta-entrega', 'novo')),
  image       TEXT NOT NULL,
  gallery     TEXT[] NOT NULL DEFAULT '{}',
  tags        TEXT[] NOT NULL DEFAULT '{}',
  description TEXT NOT NULL DEFAULT '',
  specs       JSONB NOT NULL DEFAULT '[]',   -- [{"label": "...", "value": "..."}]
  active      BOOLEAN NOT NULL DEFAULT TRUE, -- false = oculto no site
  position    INTEGER NOT NULL DEFAULT 0,    -- ordem de exibição
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS products_category_idx ON products (category);
