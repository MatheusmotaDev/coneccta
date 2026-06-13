-- ==========================================
-- 1. CRIAÇÃO DA TABELA DE DOCUMENTOS
-- ==========================================
CREATE TABLE IF NOT EXISTS project_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  projeto_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  nome VARCHAR(255) NOT NULL,
  url TEXT NOT NULL,
  tamanho_bytes BIGINT,
  tipo VARCHAR(50), -- ex: 'application/pdf', 'image/png'
  uploaded_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE project_documents ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- 2. POLICIES PARA project_documents
-- ==========================================
-- Permitir leitura para todos que tem acesso ao projeto (mesma lógica do workspace)
CREATE POLICY "Leitura de documentos do projeto" ON project_documents
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM projects p
      WHERE p.id = project_documents.projeto_id
      AND user_in_workspace(p.workspace_id)
    )
  );

-- Permitir inserção para quem tem acesso ao projeto
CREATE POLICY "Inserção de documentos no projeto" ON project_documents
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM projects p
      WHERE p.id = projeto_id
      AND user_in_workspace(p.workspace_id)
    )
  );

-- Permitir deleção
CREATE POLICY "Deleção de documentos no projeto" ON project_documents
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM projects p
      WHERE p.id = project_documents.projeto_id
      AND user_in_workspace(p.workspace_id)
    )
  );

-- ==========================================
-- 3. CRIAÇÃO DO BUCKET DE STORAGE (SE NÃO EXISTIR)
-- ==========================================
-- O bucket "project_documents" será público para facilitar o protótipo.
INSERT INTO storage.buckets (id, name, public) 
VALUES ('project_documents', 'project_documents', true)
ON CONFLICT (id) DO NOTHING;

-- Políticas do Storage
CREATE POLICY "Public Access" ON storage.objects
  FOR SELECT USING (bucket_id = 'project_documents');

CREATE POLICY "Upload Access" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'project_documents' AND auth.uid() IS NOT NULL);

CREATE POLICY "Delete Access" ON storage.objects
  FOR DELETE USING (bucket_id = 'project_documents' AND auth.uid() IS NOT NULL);
