import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';
import { Mail, Clock, CheckCircle, Plus } from 'lucide-react';

export default function Team() {
  const [members, setMembers] = useState<any[]>([]);
  const [invites, setInvites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [inviteEmail, setInviteEmail] = useState('');
  const [isInviting, setIsInviting] = useState(false);

  const workspaceId = localStorage.getItem('active_workspace');

  useEffect(() => {
    fetchTeam();
    // eslint-disable-next-line
  }, [workspaceId]);

  async function fetchTeam() {
    if (!workspaceId) return;
    setLoading(true);

    // Fetch active members
    const { data: membersData } = await supabase
      .from('workspace_members')
      .select(`papel, users ( id, nome, email )`)
      .eq('workspace_id', workspaceId);

    if (membersData) {
      setMembers(membersData.map((m: any) => ({
        papel: m.papel,
        id: Array.isArray(m.users) ? m.users[0]?.id : m.users?.id,
        nome: Array.isArray(m.users) ? m.users[0]?.nome : m.users?.nome,
        email: Array.isArray(m.users) ? m.users[0]?.email : m.users?.email,
      })));
    }

    // Fetch pending invites
    const { data: invitesData } = await supabase
      .from('workspace_invites')
      .select('*')
      .eq('workspace_id', workspaceId)
      .eq('status', 'pendente')
      .order('created_at', { ascending: false });

    if (invitesData) {
      setInvites(invitesData);
    }

    setLoading(false);
  }

  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim() || !workspaceId) return;

    // Check if user is already a member
    if (members.some(m => m.email === inviteEmail.trim())) {
      toast.error('Este e-mail já pertence a um membro do workspace.');
      return;
    }
    
    // Check if already invited
    if (invites.some(i => i.email === inviteEmail.trim())) {
      toast.error('Este e-mail já possui um convite pendente.');
      return;
    }

    const { data, error } = await supabase
      .from('workspace_invites')
      .insert([{
        workspace_id: workspaceId,
        email: inviteEmail.trim(),
        status: 'pendente'
      }])
      .select()
      .single();

    if (!error && data) {
      setInvites(prev => [data, ...prev]);

      // Disparar e-mail via Edge Function
      const { data: userData } = await supabase.auth.getUser();
      const inviterName = userData.user?.user_metadata?.nome || 'Um gestor';
      const inviteLink = window.location.origin + '/register';
      
      supabase.functions.invoke('send-invite', {
        body: {
          email_to: inviteEmail.trim(),
          workspace_name: 'sua equipe',
          inviter_name: inviterName,
          invite_link: inviteLink
        }
      });

      toast.success('Convite e e-mail enviados! Peça para a pessoa criar uma conta.');
      setInviteEmail('');
      setIsInviting(false);
    } else {
      toast.error('Erro ao enviar convite.');
    }
  };

  const removeInvite = async (id: string) => {
    const { error } = await supabase.from('workspace_invites').delete().eq('id', id);
    if (!error) {
      setInvites(prev => prev.filter(i => i.id !== id));
      toast.success('Convite cancelado.');
    }
  };

  if (loading) return <div>Carregando equipe...</div>;

  return (
    <div>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 className="type-display-md">Equipe do Workspace</h2>
          <p className="type-body" style={{ color: 'var(--text-secondary)' }}>Gerencie os membros que têm acesso a este espaço.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsInviting(!isInviting)}>
          <Plus size={18} /> Convidar Pessoa
        </button>
      </header>

      {isInviting && (
        <div className="card" style={{ padding: '2rem', marginBottom: '2rem', backgroundColor: 'var(--surface-raised)' }}>
          <h3 className="type-heading" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Mail size={20} color="var(--brand-primary)" /> Enviar Convite por E-mail
          </h3>
          <p className="type-body" style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            O membro receberá acesso automático assim que criar uma conta usando o e-mail convidado.
          </p>
          <form onSubmit={handleSendInvite} style={{ display: 'flex', gap: '1rem' }}>
            <input 
              type="email" 
              required
              className="input-field" 
              placeholder="E-mail do colega..." 
              value={inviteEmail}
              onChange={e => setInviteEmail(e.target.value)}
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-primary">Gerar Convite</button>
          </form>
        </div>
      )}

      {invites.length > 0 && (
        <div style={{ marginBottom: '3rem' }}>
          <h3 className="type-heading" style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '1rem' }}>Convites Pendentes</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {invites.map(invite => (
              <div key={invite.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ padding: '0.5rem', backgroundColor: 'var(--surface-sunken)', borderRadius: '50%' }}>
                    <Clock size={16} color="var(--warning)" />
                  </div>
                  <div>
                    <div className="type-body-strong">{invite.email}</div>
                    <div className="type-caption" style={{ color: 'var(--text-tertiary)' }}>Aguardando criação da conta...</div>
                  </div>
                </div>
                <button className="btn-ghost" style={{ color: 'var(--danger)', fontSize: '0.875rem' }} onClick={() => removeInvite(invite.id)}>
                  Cancelar Convite
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="type-heading" style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '1rem' }}>Membros Ativos</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {members.map(member => (
            <div key={member.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--brand-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                  {(member.nome || 'U').charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="type-body-strong">{member.nome}</div>
                  <div className="type-caption" style={{ color: 'var(--text-tertiary)' }}>{member.email}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ padding: '0.25rem 0.75rem', backgroundColor: 'var(--surface-sunken)', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
                  {member.papel}
                </span>
                <CheckCircle size={20} color="var(--success)" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
