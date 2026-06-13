import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Plus, MoreHorizontal, FileText, Calendar, 
  CheckCircle, UploadCloud, Trash2, Download, GitBranch, MessageSquare, Clock, X, UserPlus, AlertCircle
} from 'lucide-react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';
import { useAuth } from '../contexts/AuthContext';

interface Task {
  id: string;
  etapa_id: string;
  titulo: string;
  descricao?: string;
  status: string;
  prioridade: string;
  prazo?: string;
  responsavel_id?: string;
}

interface Stage {
  id: string;
  nome: string;
  ordem: number;
  tasks: Task[];
}

interface Member {
  id: string;
  nome: string;
  email: string;
  papel?: string;
}

export default function ProjectDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('kanban');
  const [stages, setStages] = useState<Stage[]>([]);
  const [project, setProject] = useState<any>(null);
  const [projectMembers, setProjectMembers] = useState<Member[]>([]);
  const [workspaceMembers, setWorkspaceMembers] = useState<Member[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);
  const [taskCommentsCount, setTaskCommentsCount] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  
  // Edit Project State
  const [isEditingProject, setIsEditingProject] = useState(false);
  const [editNome, setEditNome] = useState('');
  const [editDescricao, setEditDescricao] = useState('');
  const [editGithub, setEditGithub] = useState('');

  // Task Creation State
  const [creatingTaskFor, setCreatingTaskFor] = useState<string | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  
  // Task Detail (Drawer) State
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [taskComments, setTaskComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState('');

  // Team Invite State
  const [isInviting, setIsInviting] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const workspaceId = localStorage.getItem('active_workspace');

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, [id, workspaceId]);

  async function fetchData() {
    if (!id || !workspaceId) return;
    setLoading(true);
    
    // 1. Fetch Project
    const { data: projectData } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single();
    if (projectData) {
      setProject(projectData);
      setEditNome(projectData.nome);
      setEditDescricao(projectData.descricao || '');
      setEditGithub(projectData.github_repo_url || '');
    }

    // 2. Fetch Stages and Tasks
    const { data: stagesData } = await supabase
      .from('stages')
      .select('*')
      .eq('projeto_id', id)
      .order('ordem');

    let allTasks: Task[] = [];
    if (stagesData && stagesData.length > 0) {
      const stageIds = stagesData.map(s => s.id);
      const { data: tasksData } = await supabase
        .from('tasks')
        .select('*')
        .in('etapa_id', stageIds);
        
      allTasks = tasksData || [];
      const stagesWithTasks = stagesData.map(stage => ({
        ...stage,
        tasks: allTasks.filter(t => t.etapa_id === stage.id)
      }));
      setStages(stagesWithTasks);

      // Fetch Comment Counts
      if (allTasks.length > 0) {
        const { data: commentsData } = await supabase
          .from('task_comments')
          .select('task_id');
        if (commentsData) {
          const counts: Record<string, number> = {};
          commentsData.forEach(c => {
            counts[c.task_id] = (counts[c.task_id] || 0) + 1;
          });
          setTaskCommentsCount(counts);
        }
      }
    }

    // 3. Fetch Project Members
    const { data: pmData } = await supabase
      .from('project_members')
      .select(`users ( id, nome, email )`)
      .eq('projeto_id', id);
      
    if (pmData) {
      const pMembers = pmData.map((m: any) => {
        const u = Array.isArray(m.users) ? m.users[0] : m.users;
        return { id: u?.id, nome: u?.nome || 'Usuário', email: u?.email };
      }).filter((m: any) => m.id);
      setProjectMembers(pMembers);
    }

    // 4. Fetch Workspace Members (for invites)
    const { data: wmData } = await supabase
      .from('workspace_members')
      .select(`papel, users ( id, nome, email )`)
      .eq('workspace_id', workspaceId);
      
    if (wmData) {
      const wMembers = wmData.map((m: any) => {
        const u = Array.isArray(m.users) ? m.users[0] : m.users;
        return { id: u?.id, nome: u?.nome || 'Usuário', email: u?.email, papel: m.papel };
      }).filter((m: any) => m.id);
      setWorkspaceMembers(wMembers);
    }

    // 5. Fetch Documents
    const { data: docsData } = await supabase
      .from('project_documents')
      .select('*')
      .eq('projeto_id', id)
      .order('created_at', { ascending: false });
    if (docsData) setDocuments(docsData);

    setLoading(false);
  }

  // --- KANBAN ---
  const onDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const sourceStage = stages.find(s => s.id === source.droppableId);
    const destStage = stages.find(s => s.id === destination.droppableId);
    if (!sourceStage || !destStage) return;

    const newStages = Array.from(stages);
    const sourceStageIndex = newStages.findIndex(s => s.id === sourceStage.id);
    const destStageIndex = newStages.findIndex(s => s.id === destStage.id);

    const draggedTask = sourceStage.tasks.find(t => t.id === draggableId);
    if (!draggedTask) return;

    newStages[sourceStageIndex].tasks.splice(source.index, 1);
    draggedTask.etapa_id = destStage.id;
    newStages[destStageIndex].tasks.splice(destination.index, 0, draggedTask);

    setStages(newStages);
    await supabase.from('tasks').update({ etapa_id: destStage.id }).eq('id', draggableId);
  };

  const submitNewTask = async (stageId: string) => {
    if (!newTaskTitle.trim() || !workspaceId) {
      setCreatingTaskFor(null);
      return;
    }
    const newTask = {
      workspace_id: workspaceId,
      etapa_id: stageId,
      titulo: newTaskTitle.trim(),
      status: 'pendente',
      prioridade: 'media'
    };

    setCreatingTaskFor(null);
    setNewTaskTitle('');

    const { data, error } = await supabase.from('tasks').insert([newTask]).select().single();
    if (error || !data) {
      toast.error('Erro ao criar tarefa');
      return;
    }

    setStages(prev => prev.map(s => {
      if (s.id === stageId) return { ...s, tasks: [...s.tasks, data] };
      return s;
    }));
  };

  // --- TASK DRAWER ---
  const openTaskDetail = async (task: Task) => {
    setSelectedTask(task);
    // Fetch comments
    const { data } = await supabase
      .from('task_comments')
      .select(`*, users (nome)`)
      .eq('task_id', task.id)
      .order('created_at', { ascending: true });
    
    if (data) {
      const formatted = data.map(d => ({
        ...d,
        user_name: Array.isArray(d.users) ? d.users[0]?.nome : d.users?.nome
      }));
      setTaskComments(formatted);
    }
  };

  const updateSelectedTask = async (field: keyof Task, value: any) => {
    if (!selectedTask) return;
    const updated = { ...selectedTask, [field]: value };
    setSelectedTask(updated);

    // Update in UI stages immediately
    setStages(prev => prev.map(stage => {
      if (stage.id === updated.etapa_id) {
        return { ...stage, tasks: stage.tasks.map(t => t.id === updated.id ? updated : t) };
      }
      return stage;
    }));

    await supabase.from('tasks').update({ [field]: value }).eq('id', selectedTask.id);
  };

  const sendComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTask || !newComment.trim() || !user) return;

    const { data, error } = await supabase
      .from('task_comments')
      .insert([{
        task_id: selectedTask.id,
        user_id: user.id,
        texto: newComment.trim()
      }])
      .select('*, users (nome)')
      .single();

    if (!error && data) {
      const formatted = {
        ...data,
        user_name: Array.isArray(data.users) ? data.users[0]?.nome : data.users?.nome
      };
      setTaskComments(prev => [...prev, formatted]);
      setNewComment('');
      setTaskCommentsCount(prev => ({ ...prev, [selectedTask.id]: (prev[selectedTask.id] || 0) + 1 }));
    }
  };

  // --- PROJECT SETTINGS ---
  const handleSaveProject = async () => {
    if (!id || !editNome.trim()) return;
    const updates = { nome: editNome, descricao: editDescricao, github_repo_url: editGithub };
    const { error } = await supabase.from('projects').update(updates).eq('id', id);
    if (error) {
      toast.error('Erro ao atualizar projeto');
    } else {
      setProject({ ...project, ...updates });
      setIsEditingProject(false);
      toast.success('Projeto atualizado!');
    }
  };

  const inviteMemberDirectly = async (userId: string) => {
    if (!id) return;
    const { error } = await supabase.from('project_members').insert([{ projeto_id: id, user_id: userId }]);
    if (error) {
      toast.error('Erro ao adicionar membro');
    } else {
      toast.success('Membro adicionado!');
      const newMember = workspaceMembers.find(m => m.id === userId);
      if (newMember) {
        setProjectMembers(prev => [...prev, newMember]);
      }
    }
  };

  const inviteMemberByEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !workspaceId || !inviteEmail.trim()) return;
    
    // Check if user is already in workspace
    if (workspaceMembers.some(m => m.email === inviteEmail.trim())) {
      toast.error('Este usuário já está no seu workspace. Adicione-o pela lista acima.');
      return;
    }

    const { error } = await supabase
      .from('workspace_invites')
      .insert([{
        workspace_id: workspaceId,
        projeto_id: id,
        email: inviteEmail.trim(),
        status: 'pendente'
      }]);

    if (!error) {
      // Disparar e-mail via Edge Function
      const { data: userData } = await supabase.auth.getUser();
      const inviterName = userData.user?.user_metadata?.nome || 'Um gestor';
      const inviteLink = window.location.origin + '/register';
      
      supabase.functions.invoke('send-invite', {
        body: {
          email_to: inviteEmail.trim(),
          workspace_name: 'o projeto',
          inviter_name: inviterName,
          invite_link: inviteLink
        }
      });

      toast.success('Convite e e-mail enviados!');
      setInviteEmail('');
    } else {
      toast.error('Erro ao enviar convite, talvez já exista um pendente.');
    }
  };

  const removeMember = async (userId: string) => {
    if (!id) return;
    const { error } = await supabase.from('project_members').delete().match({ projeto_id: id, user_id: userId });
    if (!error) {
      setProjectMembers(prev => prev.filter(m => m.id !== userId));
      toast.success('Membro removido');
    }
  };

  const getMemberEfficiency = (memberId: string) => {
    const memberTasks = stages.flatMap(s => s.tasks || []).filter(t => t.responsavel_id === memberId);
    if (memberTasks.length === 0) return { total: 0, done: 0, percent: 0 };
    
    const doneTasks = memberTasks.filter(t => {
      const stage = stages.find(s => s.id === t.etapa_id);
      return stage && (stage.nome || '').toLowerCase().includes('conclu');
    });
    
    return {
      total: memberTasks.length,
      done: doneTasks.length,
      percent: Math.round((doneTasks.length / memberTasks.length) * 100)
    };
  };

  // --- DOCUMENTS ---
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !id) return;
    try {
      setUploading(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${id}/${crypto.randomUUID()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage.from('project_documents').upload(fileName, file);
      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage.from('project_documents').getPublicUrl(fileName);
      const { data: newDoc, error: dbError } = await supabase
        .from('project_documents')
        .insert([{ projeto_id: id, nome: file.name, url: urlData.publicUrl, tipo: file.type || 'Arquivo', tamanho_bytes: file.size }])
        .select().single();

      if (dbError) throw dbError;
      if (newDoc) {
        setDocuments(prev => [newDoc, ...prev]);
        toast.success('Documento enviado!');
      }
    } catch (err: any) {
      toast.error('Erro no upload: ' + err.message);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDeleteDocument = async (docId: string, url: string) => {
    toast('Excluir documento?', {
      action: {
        label: 'Excluir',
        onClick: async () => {
          try {
            await supabase.from('project_documents').delete().eq('id', docId);
            try {
              const path = url.split('/project_documents/')[1];
              if (path) await supabase.storage.from('project_documents').remove([path]);
            } catch (e) {}
            setDocuments(prev => prev.filter(d => d.id !== docId));
            toast.success('Documento excluído!');
          } catch (err) {
            toast.error('Erro ao excluir');
          }
        }
      }
    });
  };

  const isOverdue = (dateString?: string) => {
    if (!dateString) return false;
    return new Date(dateString) < new Date();
  };

  const getPriorityClass = (priority: string) => {
    switch(priority) {
      case 'baixa': return 'backlog';
      case 'media': return 'progress';
      case 'alta': return 'review';
      case 'urgente': return 'blocked';
      default: return 'backlog';
    }
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      
      {/* HEADER */}
      <header style={{ marginBottom: '2rem' }}>
        <Link to="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '1rem', textDecoration: 'none' }}>
          <ArrowLeft size={16} /> Voltar aos projetos
        </Link>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h2 className="type-display-lg" style={{ color: 'var(--text-primary)' }}>{project?.nome || 'Projeto'}</h2>
          </div>
          <button className="btn btn-secondary" onClick={() => setIsEditingProject(true)}>Opções do Projeto</button>
        </div>
      </header>

      {/* EDIT MODAL */}
      {isEditingProject && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 100, 
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div className="card" style={{ padding: '2rem', width: '100%', maxWidth: '500px', backgroundColor: 'var(--surface-raised)' }}>
            <h3 className="type-heading" style={{ marginBottom: '1.5rem' }}>Opções do Projeto</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <label className="type-body-strong" style={{ display: 'block', marginBottom: '0.5rem' }}>Nome do Projeto</label>
                <input className="input-field" value={editNome} onChange={e => setEditNome(e.target.value)} style={{ width: '100%' }} />
              </div>
              <div>
                <label className="type-body-strong" style={{ display: 'block', marginBottom: '0.5rem' }}>Descrição</label>
                <textarea className="input-field" value={editDescricao} onChange={e => setEditDescricao(e.target.value)} style={{ width: '100%', minHeight: '80px', resize: 'vertical' }} />
              </div>
              <div>
                <label className="type-body-strong" style={{ display: 'block', marginBottom: '0.5rem' }}>URL do GitHub (opcional)</label>
                <input className="input-field" placeholder="https://github.com/..." value={editGithub} onChange={e => setEditGithub(e.target.value)} style={{ width: '100%' }} />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button className="btn btn-secondary" onClick={() => setIsEditingProject(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={handleSaveProject}>Salvar Alterações</button>
            </div>
          </div>
        </div>
      )}

      {/* TABS */}
      <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid var(--border-subtle)', marginBottom: '1.5rem' }}>
        {['Visão Geral', 'Kanban', 'Equipe', 'Documentos'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase())}
            style={{ 
              padding: '0.75rem 0', background: 'none', border: 'none',
              borderBottom: activeTab === tab.toLowerCase() ? '2px solid var(--brand-primary)' : '2px solid transparent',
              color: activeTab === tab.toLowerCase() ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: 500, cursor: 'pointer', fontSize: '0.9375rem', transition: 'all 0.2s ease', fontFamily: 'var(--font-body)'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflow: 'hidden', overflowY: activeTab === 'kanban' ? 'hidden' : 'auto', position: 'relative' }}>
        
        {/* ABA: KANBAN */}
        {activeTab === 'kanban' && (
          <DragDropContext onDragEnd={onDragEnd}>
            <div style={{ display: 'flex', gap: '1.5rem', height: '100%', overflowX: 'auto', paddingBottom: '1rem', alignItems: 'flex-start' }}>
              {stages.map(stage => (
                <div key={stage.id} style={{ minWidth: '320px', width: '320px', backgroundColor: 'var(--surface-sunken)', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', maxHeight: '100%' }}>
                  <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600 }}>
                    <span className="type-heading">{stage.nome} <span className="type-caption" style={{ color: 'var(--text-tertiary)', marginLeft: '0.5rem' }}>{stage.tasks.length}</span></span>
                    <button className="btn-ghost" style={{ padding: '0.25rem', border: 'none', cursor: 'pointer', background: 'none' }}><MoreHorizontal size={16} color="var(--text-secondary)" /></button>
                  </div>
                  
                  <Droppable droppableId={stage.id}>
                    {(provided) => (
                      <div {...provided.droppableProps} ref={provided.innerRef} style={{ padding: '0 1rem 1rem', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem', minHeight: '100px' }}>
                        {stage.tasks.map((task, index) => {
                          const overdue = isOverdue(task.prazo);
                          const responsible = projectMembers.find(m => m.id === task.responsavel_id);
                          return (
                            <Draggable key={task.id} draggableId={task.id} index={index}>
                              {(provided, snapshot) => (
                                <div 
                                  ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}
                                  className="card" 
                                  onClick={() => openTaskDetail(task)}
                                  style={{ 
                                    padding: '1rem', cursor: 'grab', border: '1px solid var(--border-default)',
                                    boxShadow: snapshot.isDragging ? '0 8px 24px rgba(0,0,0,0.15)' : '0 2px 4px rgba(0,0,0,0.05)',
                                    transition: 'border-color 0.2s',
                                    ...provided.draggableProps.style 
                                  }}
                                >
                                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                      <div className={`indicator ${getPriorityClass(task.prioridade || 'media')}`}></div>
                                      <span className="type-caption" style={{ color: 'var(--text-secondary)' }}>{(task.prioridade || 'media').toUpperCase()}</span>
                                    </div>
                                    <span className="type-mono" style={{ color: 'var(--text-tertiary)', fontSize: '0.7rem' }}>#{task.id.slice(0,4)}</span>
                                  </div>
                                  <h4 className="type-body-strong" style={{ marginBottom: '1rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>{task.titulo}</h4>
                                  
                                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem' }}>
                                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                                      {task.prazo && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: overdue ? 'var(--danger)' : 'var(--text-tertiary)', fontSize: '0.75rem', fontWeight: overdue ? 600 : 400 }}>
                                          <Clock size={12} /> {new Date(task.prazo).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                                        </div>
                                      )}
                                      {taskCommentsCount[task.id] > 0 && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>
                                          <MessageSquare size={12} /> {taskCommentsCount[task.id]}
                                        </div>
                                      )}
                                    </div>
                                    {responsible && (
                                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--brand-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 600 }} title={responsible.nome}>
                                        {responsible.nome.charAt(0).toUpperCase()}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                            </Draggable>
                          );
                        })}
                        {provided.placeholder}
                        
                        {creatingTaskFor === stage.id ? (
                          <div style={{ padding: '0', backgroundColor: 'var(--surface-raised)', borderRadius: 'var(--radius-md)', border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                            <input
                              type="text" autoFocus placeholder="Título da tarefa..." value={newTaskTitle}
                              onChange={e => setNewTaskTitle(e.target.value)}
                              onKeyDown={e => {
                                if (e.key === 'Enter') submitNewTask(stage.id);
                                if (e.key === 'Escape') setCreatingTaskFor(null);
                              }}
                              onBlur={() => { if (!newTaskTitle.trim()) setCreatingTaskFor(null); }}
                              style={{ width: '100%', padding: '1rem', border: 'none', background: 'transparent', outline: 'none', color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontSize: '0.9375rem' }}
                            />
                          </div>
                        ) : (
                          <button 
                            className="btn-ghost" 
                            onClick={() => { setCreatingTaskFor(stage.id); setNewTaskTitle(''); }}
                            style={{ border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', cursor: 'pointer', marginTop: '0.25rem', color: 'var(--text-tertiary)', width: '100%' }}
                          >
                            <Plus size={16} /> <span className="type-body" style={{ fontSize: '0.875rem' }}>Nova Tarefa</span>
                          </button>
                        )}
                      </div>
                    )}
                  </Droppable>
                </div>
              ))}
            </div>
          </DragDropContext>
        )}

        {/* MODAL DE TAREFA (DRAWER) */}
        {selectedTask && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', justifyContent: 'flex-end' }} onClick={() => setSelectedTask(null)}>
            <div 
              className="task-drawer"
              style={{ 
                width: '100%', maxWidth: '600px', backgroundColor: 'var(--surface-raised)', height: '100%',
                display: 'flex', flexDirection: 'column', animation: 'slideIn 0.3s ease'
              }}
              onClick={e => e.stopPropagation()}
            >
              <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="type-mono" style={{ color: 'var(--text-tertiary)' }}>#{selectedTask.id.slice(0,6)}</span>
                <button className="btn-ghost" onClick={() => setSelectedTask(null)} style={{ padding: '0.5rem' }}><X size={20} /></button>
              </div>
              
              <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Title */}
                <input 
                  type="text" 
                  value={selectedTask.titulo} 
                  onChange={e => updateSelectedTask('titulo', e.target.value)}
                  style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)', background: 'transparent', border: 'none', outline: 'none', width: '100%' }}
                />

                {/* Properties Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '1rem', alignItems: 'center' }}>
                  <span className="type-body" style={{ color: 'var(--text-secondary)' }}>Status</span>
                  <select className="input-field" value={selectedTask.etapa_id} onChange={e => updateSelectedTask('etapa_id', e.target.value)} style={{ padding: '0.25rem 0.5rem' }}>
                    {stages.map(s => <option key={s.id} value={s.id}>{s.nome}</option>)}
                  </select>

                  <span className="type-body" style={{ color: 'var(--text-secondary)' }}>Responsável</span>
                  <select className="input-field" value={selectedTask.responsavel_id || ''} onChange={e => updateSelectedTask('responsavel_id', e.target.value || null)} style={{ padding: '0.25rem 0.5rem' }}>
                    <option value="">Não atribuído</option>
                    {projectMembers.map(m => <option key={m.id} value={m.id}>{m.nome}</option>)}
                  </select>

                  <span className="type-body" style={{ color: 'var(--text-secondary)' }}>Prazo</span>
                  <input type="date" className="input-field" value={selectedTask.prazo || ''} onChange={e => updateSelectedTask('prazo', e.target.value || null)} style={{ padding: '0.25rem 0.5rem' }} />

                  <span className="type-body" style={{ color: 'var(--text-secondary)' }}>Prioridade</span>
                  <select className="input-field" value={selectedTask.prioridade} onChange={e => updateSelectedTask('prioridade', e.target.value)} style={{ padding: '0.25rem 0.5rem' }}>
                    <option value="baixa">Baixa</option>
                    <option value="media">Média</option>
                    <option value="alta">Alta</option>
                    <option value="urgente">Urgente</option>
                  </select>
                </div>

                {/* Description (Markdown allowed) */}
                <div>
                  <h4 className="type-body-strong" style={{ marginBottom: '0.75rem' }}>Descrição</h4>
                  <textarea 
                    className="input-field" 
                    placeholder="Adicione mais detalhes (suporta markdown)..."
                    value={selectedTask.descricao || ''} 
                    onChange={e => updateSelectedTask('descricao', e.target.value)}
                    style={{ width: '100%', minHeight: '120px', resize: 'vertical', fontFamily: 'var(--font-mono)', fontSize: '0.875rem', lineHeight: 1.5 }}
                  />
                </div>

                {/* Chat Section */}
                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem' }}>
                  <h4 className="type-body-strong" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MessageSquare size={16} /> Discussão
                  </h4>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1rem' }}>
                    {taskComments.length === 0 ? (
                      <p style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>Nenhum comentário ainda.</p>
                    ) : (
                      taskComments.map(c => (
                        <div key={c.id} style={{ display: 'flex', gap: '0.75rem' }}>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--surface-sunken)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 600 }}>
                            {(c.user_name || 'U').charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.25rem' }}>
                              <span className="type-body-strong">{c.user_name}</span>
                              <span style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)' }}>{new Date(c.created_at).toLocaleDateString('pt-BR')}</span>
                            </div>
                            <p className="type-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.4 }}>{c.texto}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <form onSubmit={sendComment} style={{ display: 'flex', gap: '0.5rem' }}>
                    <input 
                      type="text" 
                      className="input-field" 
                      placeholder="Escreva um comentário..." 
                      value={newComment} 
                      onChange={e => setNewComment(e.target.value)}
                      style={{ flex: 1 }}
                    />
                    <button type="submit" className="btn btn-secondary" disabled={!newComment.trim()}>Enviar</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ABA: VISÃO GERAL */}
        {activeTab === 'visão geral' && project && (
          <div className="stack-on-mobile" style={{ display: 'flex', gap: '2rem', padding: '1rem 0' }}>
            <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="card" style={{ padding: '2rem' }}>
                <h3 className="type-heading" style={{ marginBottom: '1rem' }}>Sobre o Projeto</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {project.descricao || 'Nenhuma descrição fornecida para este projeto. Vá em Opções do Projeto para adicionar.'}
                </p>
                {project.github_repo_url && (
                  <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle)' }}>
                    <h4 className="type-body-strong" style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <GitBranch size={16} /> Repositório Oficial
                    </h4>
                    <a href={project.github_repo_url} target="_blank" rel="noreferrer" style={{ color: 'var(--brand-primary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      {project.github_repo_url}
                    </a>
                  </div>
                )}
              </div>
              
              <div className="card" style={{ padding: '2rem' }}>
                <h3 className="type-heading" style={{ marginBottom: '1.5rem' }}>Progresso das Tarefas</h3>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ flex: 1, padding: '1.5rem', backgroundColor: 'var(--surface-raised)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--brand-primary)' }}>
                      {stages.reduce((acc, stage) => acc + stage.tasks.length, 0)}
                    </div>
                    <div className="type-body" style={{ color: 'var(--text-secondary)' }}>Total de Tarefas</div>
                  </div>
                  <div style={{ flex: 1, padding: '1.5rem', backgroundColor: 'var(--surface-raised)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--success)' }}>
                      {stages.find(s => (s.nome || '').toLowerCase().includes('conclu'))?.tasks.length || 0}
                    </div>
                    <div className="type-body" style={{ color: 'var(--text-secondary)' }}>Concluídas</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="card" style={{ padding: '2rem' }}>
                <h3 className="type-heading" style={{ marginBottom: '1.5rem' }}>Detalhes do Projeto</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '0.75rem', backgroundColor: 'var(--surface-raised)', borderRadius: '50%' }}>
                      <Calendar size={20} color="var(--brand-primary)" />
                    </div>
                    <div>
                      <div className="type-caption" style={{ color: 'var(--text-tertiary)' }}>DATA DE CRIAÇÃO</div>
                      <div className="type-body-strong">{new Date(project.created_at).toLocaleDateString('pt-BR')}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '0.75rem', backgroundColor: 'var(--surface-raised)', borderRadius: '50%' }}>
                      <CheckCircle size={20} color="var(--success)" />
                    </div>
                    <div>
                      <div className="type-caption" style={{ color: 'var(--text-tertiary)' }}>STATUS ATUAL</div>
                      <div className="type-body-strong" style={{ textTransform: 'capitalize' }}>
                        {(project.status || 'planejamento').replace('_', ' ')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ABA: EQUIPE (Project Members only) */}
        {activeTab === 'equipe' && (
          <div style={{ padding: '1rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
              <h3 className="type-heading">Membros deste Projeto</h3>
              <button className="btn btn-secondary" onClick={() => setIsInviting(!isInviting)}>
                <UserPlus size={16} /> Adicionar Membro
              </button>
            </div>

            {isInviting && (
              <div style={{
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
                backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 100, 
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <div className="card" style={{ padding: '0', width: '100%', maxWidth: '450px', backgroundColor: 'var(--surface-raised)', overflow: 'hidden' }}>
                  <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 className="type-heading">Adicionar à Equipe</h3>
                    <button className="btn-ghost" onClick={() => setIsInviting(false)} style={{ padding: '0.5rem' }}><X size={20} /></button>
                  </div>
                  
                  <div style={{ padding: '1.5rem', maxHeight: '400px', overflowY: 'auto' }}>
                    <p className="type-body" style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                      Membros do seu workspace:
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem' }}>
                      {workspaceMembers.filter(wm => !projectMembers.some(pm => pm.id === wm.id)).length === 0 ? (
                        <p style={{ textAlign: 'center', color: 'var(--text-tertiary)', padding: '1rem 0' }}>Todos os membros já estão no projeto.</p>
                      ) : (
                        workspaceMembers.filter(wm => !projectMembers.some(pm => pm.id === wm.id)).map(m => (
                          <div key={m.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', backgroundColor: 'var(--surface-sunken)', borderRadius: 'var(--radius-md)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--brand-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '0.875rem' }}>
                                {(m.nome || 'U').charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <div className="type-body-strong" style={{ fontSize: '0.875rem' }}>{m.nome}</div>
                                <div className="type-caption" style={{ color: 'var(--text-tertiary)' }}>{m.email}</div>
                              </div>
                            </div>
                            <button 
                              className="btn-ghost" 
                              style={{ padding: '0.25rem 0.75rem', color: 'var(--brand-accent)', border: '1px solid var(--brand-accent)' }}
                              onClick={() => inviteMemberDirectly(m.id)}
                            >
                              Adicionar
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                    
                    <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem' }}>
                      <h4 className="type-body-strong" style={{ marginBottom: '0.5rem' }}>Convidar pessoa nova</h4>
                      <p className="type-caption" style={{ color: 'var(--text-tertiary)', marginBottom: '1rem' }}>A pessoa ganhará acesso automático ao se cadastrar.</p>
                      <form onSubmit={inviteMemberByEmail} style={{ display: 'flex', gap: '0.5rem' }}>
                        <input 
                          type="email" required
                          className="input-field" placeholder="E-mail da pessoa..." 
                          value={inviteEmail} onChange={e => setInviteEmail(e.target.value)}
                          style={{ flex: 1, padding: '0.5rem' }}
                        />
                        <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Convidar</button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {projectMembers.length === 0 ? (
              <div style={{ padding: '3rem', textAlign: 'center', backgroundColor: 'var(--surface-sunken)', borderRadius: 'var(--radius-lg)' }}>
                <p style={{ color: 'var(--text-secondary)' }}>Este projeto é privado e ainda não tem membros além de você.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                {projectMembers.map(member => {
                  const eff = getMemberEfficiency(member.id);
                  return (
                    <div key={member.id} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--brand-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '1.25rem' }}>
                            {member.nome.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="type-body-strong">{member.nome}</div>
                            <div className="type-caption" style={{ color: 'var(--text-tertiary)' }}>{member.email}</div>
                          </div>
                        </div>
                        <button className="btn-ghost" style={{ color: 'var(--danger)', padding: '0.5rem' }} onClick={() => removeMember(member.id)} title="Remover do Projeto">
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div style={{ backgroundColor: 'var(--surface-sunken)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                          <span className="type-caption" style={{ color: 'var(--text-secondary)' }}>EFICIÊNCIA ({eff.done}/{eff.total} tarefas)</span>
                          <span className="type-body-strong" style={{ color: eff.percent > 70 ? 'var(--success)' : eff.percent > 30 ? 'var(--warning)' : 'var(--text-tertiary)' }}>
                            {eff.total > 0 ? `${eff.percent}%` : 'Sem tarefas'}
                          </span>
                        </div>
                        {eff.total > 0 && (
                          <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--surface-raised)', borderRadius: '3px', overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${eff.percent}%`, backgroundColor: eff.percent > 70 ? 'var(--success)' : 'var(--warning)', transition: 'width 0.5s ease' }}></div>
                          </div>
                        )}
                        {eff.total > 0 && eff.percent < 30 && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--warning)', fontSize: '0.75rem', marginTop: '0.75rem' }}>
                            <AlertCircle size={12} /> Desempenho abaixo da média
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ABA: DOCUMENTOS */}
        {activeTab === 'documentos' && (
          <div style={{ padding: '1rem 0', maxWidth: '800px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
              <h3 className="type-heading">Central de Documentos</h3>
              <div>
                <input type="file" ref={fileInputRef} style={{ display: 'none' }} onChange={handleFileUpload} />
                <button className="btn btn-primary" disabled={uploading} onClick={() => fileInputRef.current?.click()}>
                  {uploading ? 'Enviando...' : <><UploadCloud size={16} /> Fazer Upload</>}
                </button>
              </div>
            </div>
            
            {documents.length === 0 ? (
              <div style={{ padding: '4rem', textAlign: 'center', backgroundColor: 'var(--surface-sunken)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--border-strong)' }}>
                <FileText size={48} color="var(--text-tertiary)" style={{ margin: '0 auto 1rem' }} />
                <h4 className="type-body-strong" style={{ marginBottom: '0.5rem' }}>Nenhum documento ainda</h4>
                <button className="btn btn-secondary" onClick={() => fileInputRef.current?.click()}>Procurar arquivo</button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {documents.map(doc => (
                  <div key={doc.id} className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ padding: '0.75rem', backgroundColor: 'var(--surface-sunken)', borderRadius: 'var(--radius-md)' }}>
                        <FileText size={24} color="var(--brand-primary)" />
                      </div>
                      <div>
                        <div className="type-body-strong" style={{ marginBottom: '0.25rem' }}>{doc.nome}</div>
                        <div className="type-caption" style={{ color: 'var(--text-tertiary)' }}>
                          Adicionado em {new Date(doc.created_at).toLocaleDateString('pt-BR')} • {(doc.tamanho_bytes / 1024).toFixed(1)} KB
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <a href={doc.url} target="_blank" rel="noreferrer" className="btn-ghost" style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)' }} title="Baixar">
                        <Download size={20} />
                      </a>
                      <button className="btn-ghost" style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', color: 'var(--danger)' }} onClick={() => handleDeleteDocument(doc.id, doc.url)} title="Excluir">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
