import { useEffect, useState } from 'react';
import { Search, Folder, CheckSquare, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(21, 23, 26, 0.4)',
      backdropFilter: 'blur(4px)',
      display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
      paddingTop: '10vh', zIndex: 9999
    }} onClick={() => setIsOpen(false)}>
      
      <div 
        className="card" 
        style={{ width: '100%', maxWidth: '600px', padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderBottom: '1px solid var(--border-subtle)' }}>
          <Search size={20} color="var(--text-secondary)" style={{ marginRight: '0.75rem' }} />
          <input 
            autoFocus
            type="text"
            placeholder="O que você está procurando?"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              flex: 1, border: 'none', background: 'transparent', outline: 'none',
              fontSize: '1.125rem', color: 'var(--text-primary)', fontFamily: 'var(--font-body)'
            }}
          />
          <kbd style={{ fontSize: '0.75rem', padding: '2px 6px', background: 'var(--surface-sunken)', borderRadius: '4px', border: '1px solid var(--border-default)', color: 'var(--text-secondary)' }}>
            ESC
          </kbd>
        </div>

        <div style={{ padding: '1rem', maxHeight: '400px', overflowY: 'auto' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <h4 className="type-label" style={{ color: 'var(--text-tertiary)', marginBottom: '0.5rem', paddingLeft: '0.5rem' }}>Ações Rápidas</h4>
            <div 
              style={{ padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', borderRadius: 'var(--radius-md)' }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--surface-sunken)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              onClick={() => { setIsOpen(false); navigate('/dashboard'); }}
            >
              <Plus size={16} color="var(--brand-primary)" />
              <span className="type-body" style={{ color: 'var(--text-primary)' }}>Criar novo Projeto</span>
            </div>
          </div>

          <div>
            <h4 className="type-label" style={{ color: 'var(--text-tertiary)', marginBottom: '0.5rem', paddingLeft: '0.5rem' }}>Resultados Recentes</h4>
            <div 
              style={{ padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', borderRadius: 'var(--radius-md)' }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--surface-sunken)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <Folder size={16} color="var(--text-secondary)" />
              <span className="type-body" style={{ color: 'var(--text-primary)' }}>Migração para Next.js</span>
              <span className="type-caption" style={{ color: 'var(--text-tertiary)', marginLeft: 'auto' }}>Projeto</span>
            </div>
            <div 
              style={{ padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', borderRadius: 'var(--radius-md)' }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--surface-sunken)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <CheckSquare size={16} color="var(--text-secondary)" />
              <span className="type-body" style={{ color: 'var(--text-primary)' }}>Atualizar dependências do Node</span>
              <span className="type-caption" style={{ color: 'var(--text-tertiary)', marginLeft: 'auto' }}>Tarefa</span>
            </div>
          </div>
        </div>
        
        <div style={{ padding: '0.75rem 1rem', background: 'var(--surface-sunken)', borderTop: '1px solid var(--border-subtle)', display: 'flex', gap: '1rem' }}>
          <span className="type-caption" style={{ color: 'var(--text-secondary)' }}><kbd>↑</kbd> <kbd>↓</kbd> navegar</span>
          <span className="type-caption" style={{ color: 'var(--text-secondary)' }}><kbd>Enter</kbd> selecionar</span>
        </div>
      </div>
    </div>
  );
}
