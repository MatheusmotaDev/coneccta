-- ==========================================
-- CRIAÇÃO DA TABELA WORKSPACE_INVITES
-- ==========================================
CREATE TABLE IF NOT EXISTS workspace_invites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  projeto_id UUID REFERENCES projects(id) ON DELETE CASCADE, -- opcional, se for convidado direto para um projeto
  email VARCHAR(255) NOT NULL,
  status VARCHAR(50) DEFAULT 'pendente', -- pendente, aceito
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE workspace_invites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Gestores podem ver os convites do workspace" ON workspace_invites
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM workspace_members wm 
      WHERE wm.workspace_id = workspace_invites.workspace_id 
      AND wm.user_id = auth.uid()
    )
  );

CREATE POLICY "Qualquer membro logado pode inserir convite" ON workspace_invites
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM workspace_members wm 
      WHERE wm.workspace_id = workspace_id 
      AND wm.user_id = auth.uid()
    )
  );

-- O sistema (service role) lidará com a atualização para "aceito" ou usaremos trigger,
-- mas vamos permitir update pelo próprio workspace admin/membro
CREATE POLICY "Membros podem atualizar convites" ON workspace_invites
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM workspace_members wm 
      WHERE wm.workspace_id = workspace_invites.workspace_id 
      AND wm.user_id = auth.uid()
    )
  );
  
CREATE POLICY "Membros podem deletar convites" ON workspace_invites
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM workspace_members wm 
      WHERE wm.workspace_id = workspace_invites.workspace_id 
      AND wm.user_id = auth.uid()
    )
  );

-- ==========================================
-- RPC PARA ACEITAR CONVITE NO REGISTRO
-- ==========================================
CREATE OR REPLACE FUNCTION accept_invite(p_email TEXT, p_user_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_invite RECORD;
BEGIN
  -- Verificar se existe convite pendente
  FOR v_invite IN SELECT * FROM workspace_invites WHERE email = p_email AND status = 'pendente' LOOP
    
    -- Inserir no workspace
    INSERT INTO workspace_members (workspace_id, user_id, papel)
    VALUES (v_invite.workspace_id, p_user_id, 'membro')
    ON CONFLICT DO NOTHING;
    
    -- Inserir no projeto se houver
    IF v_invite.projeto_id IS NOT NULL THEN
      INSERT INTO project_members (projeto_id, user_id)
      VALUES (v_invite.projeto_id, p_user_id)
      ON CONFLICT DO NOTHING;
    END IF;
    
    -- Atualizar convite
    UPDATE workspace_invites SET status = 'aceito' WHERE id = v_invite.id;
    
  END LOOP;
  
  RETURN TRUE;
END;
$$;
