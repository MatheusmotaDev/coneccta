import { useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { LayoutDashboard, Folder, Users, Settings, Moon, Sun, LogOut, Menu, X } from 'lucide-react';
import CommandPalette from './CommandPalette';

export default function Layout({ children }: { children: ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const { signOut, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Projetos', path: '/dashboard', icon: <Folder size={20} /> },
    { name: 'Equipe', path: '/team', icon: <Users size={20} /> },
    { name: 'Configurações', path: '/settings', icon: <Settings size={20} /> },
  ];

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="app-container">
      {/* MOBILE HEADER (Only visible on mobile via CSS or inline) */}
      <div 
        className="show-on-mobile" 
        style={{ 
          display: 'none', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '1rem', 
          borderBottom: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--surface-raised)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <img src="/logo.png" alt="Coneccta" style={{ height: '32px', width: 'auto' }} />
          <h1 style={{ margin: 0, fontSize: '1.25rem' }}>Coneccta.</h1>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-ghost" style={{ padding: '0.5rem' }} onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button className="btn btn-ghost" style={{ padding: '0.5rem' }} onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* MOBILE OVERLAY */}
      {isMobileMenuOpen && (
        <div 
          className="show-on-mobile"
          onClick={closeMenu}
          style={{
            display: 'none', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 900
          }}
        />
      )}

      {/* SIDEBAR (Responsive drawer on mobile) */}
      <aside 
        className="sidebar"
        style={isMobileMenuOpen ? {
          display: 'flex', position: 'fixed', top: 0, left: 0, bottom: 0, 
          zIndex: 1000, width: '280px', boxShadow: '2px 0 10px rgba(0,0,0,0.1)'
        } : {}}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <img src="/logo.png" alt="Coneccta" style={{ height: '44px', width: 'auto' }} />
            <h1 style={{ margin: 0 }}>Coneccta.</h1>
          </div>
          {isMobileMenuOpen && (
            <button className="btn-ghost" onClick={closeMenu} style={{ padding: '0.5rem' }}>
              <X size={20} />
            </button>
          )}
        </div>
        <ul className="nav-links">
          {navItems.map(item => (
            <li key={item.name} className={location.pathname === item.path ? 'active' : ''}>
              <Link to={item.path} onClick={closeMenu} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%' }}>
                {item.icon} {item.name}
              </Link>
            </li>
          ))}
        </ul>
        <div style={{ marginTop: 'auto' }}>
          {user && (
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user.email}
            </p>
          )}
          <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'flex-start' }} onClick={handleLogout}>
            <LogOut size={20} /> Sair
          </button>
        </div>
      </aside>

      <main className="main-content">
        <div className="hide-on-mobile" style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
          <button className="btn btn-ghost" onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
        {children}
      </main>

      <CommandPalette />
    </div>
  );
}
