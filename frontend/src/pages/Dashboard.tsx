import { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, MoreVertical, LayoutGrid, ArrowRight, Trash2, Edit2, X } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '../lib/supabase';

interface Project {
  id: string;
  nome: string;
  descricao: string | null;
  github_repo_url: string | null;
  status: string;
  workspace_id: string;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const workspaceId = localStorage.getItem('active_workspace');

  // Modals state
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  // Project Form State
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [github, setGithub] = useState('');

  // Dropdown state
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function initDashboard() {
      let currentWorkspaceId = workspaceId;

      if (!currentWorkspaceId) {
        const { data: members } = await supabase
          .from('workspace_members')
          .select('workspace_id')
          .limit(1);

        if (members && members.length > 0) {
          currentWorkspaceId = members[0].workspace_id;
          localStorage.setItem('active_workspace', currentWorkspaceId || '');
        } else {
          navigate('/onboarding');
          return;
        }
      }

      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('workspace_id', currentWorkspaceId)
        .order('created_at', { ascending: false });

      if (!error && data) {
        setProjects(data);
      }
      setLoading(false);
    }

    initDashboard();

    // Close dropdown on click outside
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdownId(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [navigate, workspaceId]);

  const openCreateModal = () => {
    setIsEditing(false);
    setCurrentProject(null);
    setNome('');
    setDescricao('');
    setGithub('');
    setShowProjectModal(true);
  };

  const openEditModal = (project: Project) => {
    setIsEditing(true);
    setCurrentProject(project);
    setNome(project.nome);
    setDescricao(project.descricao || '');
    setGithub(project.github_repo_url || '');
    setShowProjectModal(true);
    setOpenDropdownId(null);
  };

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !workspaceId) return;

    if (isEditing && currentProject) {
      // Update
      const { data, error } = await supabase
        .from('projects')
        .update({ nome: nome.trim(), descricao: descricao.trim() || null, github_repo_url: github.trim() || null })
        .eq('id', currentProject.id)
        .select()
        .single();
        
      if (!error && data) {
        setProjects(prev => prev.map(p => p.id === data.id ? data : p));
        toast.success('Projeto atualizado!');
        setShowProjectModal(false);
      } else {
        toast.error('Erro ao atualizar: ' + (error?.message || 'Erro desconhecido'));
      }
    } else {
      // Create
      const { data, error } = await supabase
        .from('projects')
        .insert([{
          nome: nome.trim(),
          descricao: descricao.trim() || null,
          github_repo_url: github.trim() || null,
          workspace_id: workspaceId,
          status: 'planejamento',
          is_private: true
        }])
        .select()
        .single();

      if (!error && data) {
        // Criar as etapas padrões (A Fazer, Em Andamento, Concluído)
        const stages = [
          { nome: 'A Fazer', projeto_id: data.id, workspace_id: workspaceId, ordem: 1 },
          { nome: 'Em Andamento', projeto_id: data.id, workspace_id: workspaceId, ordem: 2 },
          { nome: 'Concluído', projeto_id: data.id, workspace_id: workspaceId, ordem: 3 },
        ];
        await supabase.from('stages').insert(stages);
        
        // Adicionar o criador como membro
        const { data: userData } = await supabase.auth.getUser();
        if (userData.user) {
          await supabase.from('project_members').insert([{ projeto_id: data.id, user_id: userData.user.id }]);
        }

        toast.success('Projeto criado com sucesso!');
        setShowProjectModal(false);
        navigate(`/projects/${data.id}`); // Redirecionar pro projeto!
      } else {
        toast.error('Erro ao criar projeto: ' + (error?.message || 'Erro desconhecido'));
      }
    }
  };

  const confirmDelete = (project: Project) => {
    setCurrentProject(project);
    setShowDeleteModal(true);
    setOpenDropdownId(null);
  };

  const deleteProject = async () => {
    if (!currentProject) return;
    const { error } = await supabase.from('projects').delete().eq('id', currentProject.id);
    if (!error) {
      setProjects(prev => prev.filter(p => p.id !== currentProject.id));
      toast.success('Projeto excluído com sucesso.');
      setShowDeleteModal(false);
      setCurrentProject(null);
    } else {
      toast.error('Erro ao excluir projeto.');
    }
  };

  const getStatusIndicatorClass = (status: string) => {
    switch (status) {
      case 'em_andamento': return 'progress';
      case 'concluido': return 'done';
      case 'cancelado': return 'blocked';
      default: return 'backlog';
    }
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <div style={{ position: 'relative' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 className="type-display-md">Meus Projetos</h2>
          <p className="type-body" style={{ color: 'var(--text-secondary)' }}>Acompanhe o andamento de todas as suas iniciativas.</p>
        </div>
        <button className="btn btn-primary" onClick={openCreateModal}>
          <Plus size={18} /> Novo Projeto
        </button>
      </header>

      {projects.length === 0 ? (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: '6rem 2rem', textAlign: 'center', backgroundColor: 'var(--surface-raised)',
          borderRadius: 'var(--radius-lg)', border: '1px dashed var(--border-strong)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-full)', backgroundColor: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--brand-accent)' }}>
            <LayoutGrid size={32} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>Comece sua jornada</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '400px' }}>
            Seu workspace está pronto. Crie o seu primeiro projeto de forma organizada e convide sua equipe.
          </p>
          <button className="btn btn-accent" onClick={openCreateModal}>
            <Plus size={20} /> Criar Projeto
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
          gap: '1.5rem'
        }}>
          {projects.map(project => (
            <div key={project.id} className="card interactive" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Link to={`/projects/${project.id}`} style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.25rem' }}>{project.nome}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    <span className={`indicator ${getStatusIndicatorClass(project.status || 'planejamento')}`}></span>
                    <span style={{ textTransform: 'capitalize' }}>{(project.status || 'planejamento').replace('_', ' ')}</span>
                  </div>
                </Link>
                
                {/* 3 Dots Menu Button */}
                <div style={{ position: 'relative' }}>
                  <button 
                    className="btn-ghost" 
                    style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)' }} 
                    onClick={(e) => {
                      e.preventDefault();
                      setOpenDropdownId(openDropdownId === project.id ? null : project.id);
                    }}
                  >
                    <MoreVertical size={20} />
                  </button>

                  {/* Dropdown Box */}
                  {openDropdownId === project.id && (
                    <div ref={dropdownRef} style={{
                      position: 'absolute', top: '100%', right: 0, marginTop: '0.25rem',
                      backgroundColor: 'var(--surface-raised)', border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                      zIndex: 10, minWidth: '150px', overflow: 'hidden'
                    }}>
                      <button 
                        className="btn-ghost" 
                        style={{ width: '100%', textAlign: 'left', padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: 0, color: 'var(--text-primary)' }}
                        onClick={() => openEditModal(project)}
                      >
                        <Edit2 size={16} /> Editar
                      </button>
                      <button 
                        className="btn-ghost" 
                        style={{ width: '100%', textAlign: 'left', padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: 0, color: 'var(--danger)' }}
                        onClick={() => confirmDelete(project)}
                      >
                        <Trash2 size={16} /> Excluir
                      </button>
                    </div>
                  )}
                </div>
              </div>
              
              <Link to={`/projects/${project.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                  <span>Progresso</span>
                  <span style={{ fontWeight: 500 }}>-</span>
                </div>
                <div style={{ height: '6px', backgroundColor: 'var(--surface-sunken)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div style={{ width: '0%', height: '100%', backgroundColor: 'var(--brand-accent)', borderRadius: 'var(--radius-full)' }}></div>
                </div>
              </Link>

              <Link to={`/projects/${project.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--brand-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold' }}>P</div>
                </div>
                <span style={{ fontSize: '0.875rem', color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 500 }}>
                  Acessar Projeto <ArrowRight size={16} />
                </span>
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* PROJECT MODAL (Create/Edit) */}
      {showProjectModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 100, 
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <form onSubmit={saveProject} className="card" style={{ padding: '2rem', width: '100%', maxWidth: '500px', backgroundColor: 'var(--surface-raised)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 className="type-heading">{isEditing ? 'Editar Projeto' : 'Novo Projeto'}</h3>
              <button type="button" className="btn-ghost" onClick={() => setShowProjectModal(false)} style={{ padding: '0.5rem' }}><X size={20} /></button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
              <div>
                <label className="type-body-strong" style={{ display: 'block', marginBottom: '0.5rem' }}>Nome do Projeto <span style={{ color: 'var(--danger)' }}>*</span></label>
                <input required autoFocus className="input-field" placeholder="Ex: CONECCTA V2" value={nome} onChange={e => setNome(e.target.value)} style={{ width: '100%' }} />
              </div>
              <div>
                <label className="type-body-strong" style={{ display: 'block', marginBottom: '0.5rem' }}>Descrição (opcional)</label>
                <textarea className="input-field" placeholder="Breve objetivo ou escopo deste projeto..." value={descricao} onChange={e => setDescricao(e.target.value)} style={{ width: '100%', minHeight: '80px', resize: 'vertical' }} />
              </div>
              <div>
                <label className="type-body-strong" style={{ display: 'block', marginBottom: '0.5rem' }}>URL do GitHub (opcional)</label>
                <input className="input-field" placeholder="https://github.com/usuario/repo" value={github} onChange={e => setGithub(e.target.value)} style={{ width: '100%' }} />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowProjectModal(false)}>Cancelar</button>
              <button type="submit" className="btn btn-primary" disabled={!nome.trim()}>
                {isEditing ? 'Salvar Alterações' : 'Criar e Acessar'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && currentProject && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 100, 
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div className="card" style={{ padding: '2rem', width: '100%', maxWidth: '400px', backgroundColor: 'var(--surface-raised)' }}>
            <h3 className="type-heading" style={{ marginBottom: '1rem', color: 'var(--danger)' }}>Excluir Projeto</h3>
            <p className="type-body" style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.5 }}>
              Você tem certeza que deseja excluir permanentemente o projeto <strong>{currentProject.nome}</strong>? 
              <br/><br/>Todas as tarefas, anexos e comentários associados a ele serão apagados do sistema.
            </p>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowDeleteModal(false)}>Cancelar</button>
              <button type="button" className="btn btn-primary" style={{ backgroundColor: 'var(--danger)' }} onClick={deleteProject}>Sim, excluir</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
