import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

export default function Onboarding() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  
  const [step, setStep] = useState(1);
  const [workspaceName, setWorkspaceName] = useState('');
  const [subdomain, setSubdomain] = useState('');
  const [role, setRole] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreateWorkspace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!workspaceName || !subdomain) return;
    
    setLoading(true);
    
    // Gera o ID do workspace no frontend para não precisarmos do .select()
    const newWorkspaceId = crypto.randomUUID();

    // 1. Criar Workspace (sem .select() para evitar erro de leitura do RLS)
    const { error: wsError } = await supabase
      .from('workspaces')
      .insert([{ 
        id: newWorkspaceId, 
        nome: workspaceName, 
        subdominio: subdomain.toLowerCase() 
      }]);
      
    if (wsError) {
      toast.error('Erro ao criar workspace: ' + wsError.message);
      setLoading(false);
      return;
    }

    // 2. Vincular usuário como admin do novo workspace
    const { error: memberError } = await supabase
      .from('workspace_members')
      .insert([{ 
        workspace_id: newWorkspaceId, 
        user_id: user?.id, 
        papel: 'admin' 
      }]);
      
    if (memberError) {
      toast.error('Erro ao vincular membro: ' + memberError.message);
      setLoading(false);
      return;
    }

    // Workspace criado e vinculado!
    localStorage.setItem('active_workspace', newWorkspaceId);
    navigate('/dashboard');
  };

  if (step === 1) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
        <div className="card" style={{ width: '100%', maxWidth: '500px', textAlign: 'center' }}>
          <h2 className="type-display-md" style={{ marginBottom: '1rem', color: 'var(--brand-primary)' }}>Bem-vindo ao Coneccta!</h2>
          <p className="type-body" style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            Para começarmos, conte-nos um pouco sobre você. Qual seu papel principal?
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            {['Desenvolvedor / Engenharia', 'Gestor de Projetos / Produto', 'Profissional Autônomo', 'Outros'].map(r => (
              <button 
                key={r} 
                className={`btn ${role === r ? 'btn-primary' : 'btn-secondary'}`}
                style={{ justifyContent: 'flex-start', padding: '1rem', height: 'auto' }}
                onClick={() => { setRole(r); setStep(2); }}
              >
                {r}
              </button>
            ))}
          </div>
          <button className="btn btn-ghost" onClick={() => setStep(2)}>Pular etapa</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: '500px' }}>
        <h2 className="type-display-md" style={{ marginBottom: '0.5rem' }}>Crie seu Workspace</h2>
        <p className="type-body" style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          O workspace é onde sua equipe e seus projetos viverão.
        </p>

        <form onSubmit={handleCreateWorkspace}>
          <div className="input-group">
            <label className="type-label">Nome da Empresa / Equipe</label>
            <input 
              type="text" 
              className="input-field" 
              value={workspaceName} 
              onChange={e => setWorkspaceName(e.target.value)} 
              placeholder="Minha Empresa Ltda" 
              required 
            />
          </div>
          
          <div className="input-group">
            <label className="type-label">Subdomínio (Opcional na v1)</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input 
                type="text" 
                className="input-field" 
                style={{ flex: 1 }}
                value={subdomain} 
                onChange={e => setSubdomain(e.target.value.replace(/[^a-z0-9-]/g, ''))} 
                placeholder="minha-empresa" 
                required 
              />
              <span className="type-body" style={{ color: 'var(--text-tertiary)' }}>.coneccta.com</span>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Criando...' : 'Criar Workspace e Começar'}
          </button>
          
          <button 
            type="button"
            className="btn btn-ghost" 
            style={{ width: '100%', marginTop: '0.5rem', color: 'var(--text-muted)' }} 
            onClick={async () => { await signOut(); navigate('/'); }}
          >
            Sair (Fazer login com outra conta)
          </button>
        </form>
      </div>
    </div>
  );
}
