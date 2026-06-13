-- Schema para a plataforma Coneccta (Multi-Tenant & RLS)

CREATE SCHEMA IF NOT EXISTS audit;

-- ==========================================
-- DROPS DE LIMPEZA (CUIDADO EM PRODUÇÃO)
-- ==========================================
DROP TABLE IF EXISTS audit.change_log CASCADE;
DROP TABLE IF EXISTS tasks CASCADE;
DROP TABLE IF EXISTS stages CASCADE;
DROP TABLE IF EXISTS project_members CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS workspace_members CASCADE;
DROP TABLE IF EXISTS workspaces CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS deliverables CASCADE;
DROP TABLE IF EXISTS project_users CASCADE;

DROP TYPE IF EXISTS workspace_role CASCADE;
DROP TYPE IF EXISTS project_status CASCADE;
DROP TYPE IF EXISTS stage_status CASCADE;
DROP TYPE IF EXISTS task_status CASCADE;
DROP TYPE IF EXISTS task_priority CASCADE;
DROP TYPE IF EXISTS user_role CASCADE;
DROP TYPE IF EXISTS deliverable_status CASCADE;

-- ==========================================
-- TIPOS
-- ==========================================
CREATE TYPE workspace_role AS ENUM ('membro', 'gestor', 'admin');
CREATE TYPE project_status AS ENUM ('planejamento', 'em_andamento', 'concluido', 'cancelado');
CREATE TYPE stage_status AS ENUM ('pendente', 'em_andamento', 'concluida');
CREATE TYPE task_status AS ENUM ('pendente', 'em_andamento', 'concluida');
CREATE TYPE task_priority AS ENUM ('baixa', 'media', 'alta', 'urgente');

-- ==========================================
-- TABELAS CORE & MULTI-TENANCY
-- ==========================================

-- Tabela: users (relacionada ao auth.users do Supabase)
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tabela: workspaces (Tenants)
CREATE TABLE workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(255) NOT NULL,
  subdominio VARCHAR(100) UNIQUE,
  logo_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tabela: workspace_members (RBAC e Vínculo)
CREATE TABLE workspace_members (
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  papel workspace_role NOT NULL DEFAULT 'membro',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  PRIMARY KEY (workspace_id, user_id)
);

-- Tabela: projects
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  nome VARCHAR(255) NOT NULL,
  descricao TEXT,
  data_inicio DATE,
  data_fim DATE,
  status project_status NOT NULL DEFAULT 'planejamento',
  is_private BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tabela: project_members (Acesso a projetos privados)
CREATE TABLE project_members (
  projeto_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (projeto_id, user_id)
);

-- Tabela: stages (Marcos/Etapas do projeto)
CREATE TABLE stages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  projeto_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  nome VARCHAR(255) NOT NULL,
  descricao TEXT,
  ordem INTEGER NOT NULL DEFAULT 1,
  status stage_status NOT NULL DEFAULT 'pendente',
  data_inicio DATE,
  data_fim DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tabela: tasks (Tarefas)
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  etapa_id UUID NOT NULL REFERENCES stages(id) ON DELETE CASCADE,
  titulo VARCHAR(255) NOT NULL,
  descricao TEXT,
  responsavel_id UUID REFERENCES users(id) ON DELETE SET NULL,
  status task_status NOT NULL DEFAULT 'pendente',
  prioridade task_priority NOT NULL DEFAULT 'media',
  prazo DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- AUDITORIA (LGPD)
-- ==========================================

CREATE TABLE audit.change_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  table_name VARCHAR(100) NOT NULL,
  record_id UUID NOT NULL,
  action VARCHAR(10) NOT NULL, -- INSERT, UPDATE, DELETE
  old_data JSONB,
  new_data JSONB,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- ==========================================

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE stages ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Helper function para verificar pertencimento
CREATE OR REPLACE FUNCTION user_in_workspace(wid UUID) RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM workspace_members
    WHERE workspace_id = wid AND user_id = auth.uid()
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- Policies Workspaces
CREATE POLICY "Leitura de workspaces próprios" ON workspaces
  FOR SELECT USING (user_in_workspace(id));

CREATE POLICY "Usuários logados podem criar workspaces" ON workspaces
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- Policies Workspace Members
CREATE POLICY "Leitura de membros do próprio workspace" ON workspace_members
  FOR SELECT USING (user_in_workspace(workspace_id));

CREATE POLICY "Usuários logados podem se vincular a workspaces" ON workspace_members
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policies Projects
CREATE POLICY "Leitura de projetos do workspace" ON projects
  FOR SELECT USING (user_in_workspace(workspace_id));
  
CREATE POLICY "Gestão de projetos do workspace" ON projects
  FOR ALL USING (user_in_workspace(workspace_id));

-- Policies Stages
CREATE POLICY "Leitura de stages do workspace" ON stages
  FOR SELECT USING (user_in_workspace(workspace_id));

CREATE POLICY "Gestão de stages do workspace" ON stages
  FOR ALL USING (user_in_workspace(workspace_id));

-- Policies Tasks
CREATE POLICY "Leitura de tarefas do workspace" ON tasks
  FOR SELECT USING (user_in_workspace(workspace_id));

CREATE POLICY "Gestão de tarefas do workspace" ON tasks
  FOR ALL USING (user_in_workspace(workspace_id));
