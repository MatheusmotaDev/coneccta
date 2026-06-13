import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';

export default function Settings() {
  const [loading, setLoading] = useState(false);
  const [workspace, setWorkspace] = useState<any>(null);
  const [nome, setNome] = useState('');
  const [subdominio, setSubdominio] = useState('');
  
  const workspaceId = localStorage.getItem('active_workspace');

  useEffect(() => {
    async function fetchWorkspace() {
      if (!workspaceId) return;
      const { data } = await supabase.from('workspaces').select('*').eq('id', workspaceId).single();
      if (data) {
        setWorkspace(data);
        setNome(data.nome || '');
        setSubdominio(data.subdominio || '');
      }
    }
    fetchWorkspace();
  }, [workspaceId]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!workspaceId) return;
    setLoading(true);

    const { error } = await supabase
      .from('workspaces')
      .update({ nome, subdominio })
      .eq('id', workspaceId);

    if (error) {
      toast.error('Erro ao atualizar configurações');
    } else {
      toast.success('Configurações atualizadas!');
    }
    setLoading(false);
  };

  if (!workspace) return <div>Carregando configurações...</div>;

  return (
    <div>
      <h2 className="type-display-lg" style={{ marginBottom: '2rem' }}>Configurações do Workspace</h2>
      
      <div className="card" style={{ padding: '2rem', maxWidth: '600px' }}>
        <h3 className="type-heading" style={{ marginBottom: '1.5rem' }}>Detalhes do Workspace</h3>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label className="type-body-strong" style={{ display: 'block', marginBottom: '0.5rem' }}>Nome do Workspace</label>
            <input 
              type="text" 
              className="input-field" 
              value={nome} 
              onChange={e => setNome(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="type-body-strong" style={{ display: 'block', marginBottom: '0.5rem' }}>Subdomínio</label>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input 
                type="text" 
                className="input-field" 
                value={subdominio} 
                onChange={e => setSubdominio(e.target.value)}
                style={{ borderRadius: 'var(--radius-md) 0 0 var(--radius-md)', borderRight: 'none' }}
                required
              />
              <span style={{ padding: '0.75rem', backgroundColor: 'var(--surface-raised)', border: '1px solid var(--border-default)', borderLeft: 'none', borderRadius: '0 var(--radius-md) var(--radius-md) 0', color: 'var(--text-secondary)' }}>
                .coneccta.app
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Salvando...' : 'Salvar Alterações'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
