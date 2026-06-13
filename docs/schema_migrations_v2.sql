-- ==========================================
-- 1. ALTERAÇÃO NA TABELA PROJECTS
-- ==========================================
ALTER TABLE projects 
ADD COLUMN IF NOT EXISTS github_repo_url TEXT;

-- O projeto já tem a coluna is_private, vamos apenas garantir.
-- ALTER TABLE projects ADD COLUMN IF NOT EXISTS is_private BOOLEAN DEFAULT true;

-- ==========================================
-- 2. CRIAÇÃO DA TABELA TASK_COMMENTS (CHAT DA TAREFA)
-- ==========================================
CREATE TABLE IF NOT EXISTS task_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  texto TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE task_comments ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- 3. POLICIES PARA TASK_COMMENTS
-- ==========================================
CREATE POLICY "Leitura de comentarios de tarefas do workspace" ON task_comments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM tasks t
      WHERE t.id = task_comments.task_id
      AND user_in_workspace(t.workspace_id)
    )
  );

CREATE POLICY "Insercao de comentarios de tarefas" ON task_comments
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM tasks t
      WHERE t.id = task_id
      AND user_in_workspace(t.workspace_id)
    )
  );

-- ==========================================
-- 4. POLICIES PARA PROJECT MEMBERS
-- ==========================================
-- Permitir inserir membros no projeto se eu faço parte do workspace
DROP POLICY IF EXISTS "Gestao de membros de projeto do workspace" ON project_members;

CREATE POLICY "Gestao de membros de projeto do workspace" ON project_members
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM projects p
      WHERE p.id = project_members.projeto_id
      AND user_in_workspace(p.workspace_id)
    )
  );
