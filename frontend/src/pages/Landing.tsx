import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Moon, Sun, Folder, Users, FileText, CheckSquare, 
  BarChart, Zap, Bell, Calendar, ChevronDown, CheckCircle2, Shield,
  Smartphone, BrainCircuit, Clock, Target, Layers, LayoutDashboard
} from 'lucide-react';

export default function Landing() {
  const { theme, toggleTheme } = useTheme();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--surface-base)' }}>
      {/* 1. Header */}
      <header style={{ 
        display: 'flex', justifyContent: 'space-between', padding: '1rem 2rem', 
        alignItems: 'center', borderBottom: '1px solid var(--border-subtle)',
        position: 'sticky', top: 0, backgroundColor: 'rgba(var(--surface-base), 0.8)',
        backdropFilter: 'blur(12px)', zIndex: 50
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img src="/logo.png" alt="Coneccta" style={{ height: '36px', width: 'auto' }} />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '-0.02em', margin: 0 }}>Coneccta.</h1>
        </div>
        
        <div className="hide-on-mobile" style={{ display: 'flex', gap: '2rem', color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.9375rem' }}>
          <a href="#funcionalidades">Funcionalidades</a>
          <a href="#como-funciona">Como Funciona</a>
          <a href="#precos">Preços</a>
        </div>

        <div className="hide-on-mobile" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button className="btn-ghost" onClick={toggleTheme} style={{ padding: '0.5rem', borderRadius: '50%' }}>
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <Link to="/login" className="btn-ghost" style={{ fontWeight: 500 }}>Entrar</Link>
          <Link to="/register" className="btn btn-primary" style={{ borderRadius: 'var(--radius-full)' }}>Criar Conta Gratuitamente</Link>
        </div>

        <div className="show-on-mobile" style={{ display: 'none', alignItems: 'center', gap: '0.5rem' }}>
          <button className="btn-ghost" onClick={toggleTheme} style={{ padding: '0.5rem' }}>
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button className="btn-ghost" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} style={{ padding: '0.5rem' }}>
            {isMobileMenuOpen ? <CheckSquare size={24} /> : <Layers size={24} />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU DROPDOWN */}
      {isMobileMenuOpen && (
        <div className="show-on-mobile" style={{ display: 'none', flexDirection: 'column', backgroundColor: 'var(--surface-raised)', borderBottom: '1px solid var(--border-subtle)', padding: '1rem 2rem', position: 'sticky', top: '70px', zIndex: 49, gap: '1rem' }}>
          <a href="#funcionalidades" onClick={() => setIsMobileMenuOpen(false)} style={{ padding: '0.5rem 0', fontWeight: 500 }}>Funcionalidades</a>
          <a href="#como-funciona" onClick={() => setIsMobileMenuOpen(false)} style={{ padding: '0.5rem 0', fontWeight: 500 }}>Como Funciona</a>
          <a href="#precos" onClick={() => setIsMobileMenuOpen(false)} style={{ padding: '0.5rem 0', fontWeight: 500 }}>Preços</a>
          <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)' }} />
          <Link to="/login" className="btn btn-secondary" style={{ justifyContent: 'center' }}>Entrar</Link>
          <Link to="/register" className="btn btn-primary" style={{ justifyContent: 'center' }}>Criar Conta Gratuitamente</Link>
        </div>
      )}

      
      <main style={{ flex: 1 }}>
        {/* 2. Hero Section */}
        <section style={{ 
          position: 'relative', overflow: 'hidden', padding: '8rem 2rem 6rem', 
          display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' 
        }}>
          <div style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(0,0,0,0) 70%)',
            zIndex: 0, pointerEvents: 'none'
          }}></div>

          <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', padding: '0 1rem' }}>
            <h1 className="hero-title" style={{ marginBottom: '1.5rem' }}>
              Gerencie seus projetos com <br/>
              <span style={{ color: 'var(--brand-accent)' }}>inteligência e simplicidade.</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem', lineHeight: 1.6 }}>
              Organize tarefas, documentos, equipes e acompanhe o progresso em uma plataforma moderna e colaborativa.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/register" className="btn btn-accent" style={{ padding: '1.25rem 2.5rem', fontSize: '1.125rem', borderRadius: 'var(--radius-full)' }}>
                Começar Agora
              </Link>
            </div>
          </div>
        </section>

        {/* 3. Problema */}
        <section style={{ padding: '5rem 2rem', backgroundColor: 'var(--surface-raised)' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
            <h2 className="section-title" style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '3rem', fontFamily: 'var(--font-display)' }}>
              Trabalhar não deveria ser caótico.
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
              <div className="card" style={{ border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                <Layers size={32} color="#EF4444" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>Projetos espalhados</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>Informações perdidas em várias ferramentas diferentes.</p>
              </div>
              <div className="card" style={{ border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                <Clock size={32} color="#EF4444" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>Progresso invisível</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>Dificuldade para saber quem está fazendo o quê e quando termina.</p>
              </div>
              <div className="card" style={{ border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                <FileText size={32} color="#EF4444" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>Documentação perdida</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>Falta de centralização de arquivos importantes e links.</p>
              </div>
              <div className="card" style={{ border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                <Users size={32} color="#EF4444" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>Comunicação falha</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>Equipes desalinhadas causando retrabalho constante.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Solução */}
        <section style={{ padding: '6rem 2rem' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>
              A plataforma definitiva para sua equipe.
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', marginBottom: '4rem', maxWidth: '700px', margin: '0 auto 4rem' }}>
              Centralize informações, gerencie tarefas e colabore em tempo real, tudo no mesmo lugar.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', textAlign: 'left' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <CheckCircle2 size={24} color="var(--brand-accent)" style={{ flexShrink: 0, marginTop: '4px' }} />
                <div>
                  <h4 style={{ fontWeight: 600, fontSize: '1.125rem', marginBottom: '0.25rem' }}>Centralização</h4>
                  <p style={{ color: 'var(--text-secondary)' }}>Fim da troca constante de abas e aplicativos.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <CheckCircle2 size={24} color="var(--brand-accent)" style={{ flexShrink: 0, marginTop: '4px' }} />
                <div>
                  <h4 style={{ fontWeight: 600, fontSize: '1.125rem', marginBottom: '0.25rem' }}>Tarefas claras</h4>
                  <p style={{ color: 'var(--text-secondary)' }}>Cronogramas definidos e responsabilidades nítidas.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <CheckCircle2 size={24} color="var(--brand-accent)" style={{ flexShrink: 0, marginTop: '4px' }} />
                <div>
                  <h4 style={{ fontWeight: 600, fontSize: '1.125rem', marginBottom: '0.25rem' }}>Colaboração</h4>
                  <p style={{ color: 'var(--text-secondary)' }}>Membros da equipe trabalhando em sincronia.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <CheckCircle2 size={24} color="var(--brand-accent)" style={{ flexShrink: 0, marginTop: '4px' }} />
                <div>
                  <h4 style={{ fontWeight: 600, fontSize: '1.125rem', marginBottom: '0.25rem' }}>Métricas precisas</h4>
                  <p style={{ color: 'var(--text-secondary)' }}>Acompanhamento de progresso com dados reais.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Funcionalidades */}
        <section id="funcionalidades" style={{ padding: '6rem 2rem', backgroundColor: 'var(--surface-raised)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, textAlign: 'center', marginBottom: '4rem', fontFamily: 'var(--font-display)' }}>
              Tudo o que você precisa.
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {[
                { icon: Folder, color: '#3B82F6', title: 'Gestão de Projetos', desc: 'Criação e gerenciamento completo.' },
                { icon: Users, color: '#10B981', title: 'Equipes', desc: 'Gestão de membros e permissões.' },
                { icon: FileText, color: '#F59E0B', title: 'Documentos', desc: 'Upload e organização de arquivos.' },
                { icon: CheckSquare, color: '#8B5CF6', title: 'Checklists', desc: 'Controle visual de tarefas.' },
                { icon: BarChart, color: '#EC4899', title: 'Dashboard', desc: 'Indicadores e progresso visual.' },
                { icon: BrainCircuit, color: '#6366F1', title: 'Recursos Inteligentes', desc: 'Sugestões automatizadas de organização.' },
                { icon: Bell, color: '#EF4444', title: 'Notificações', desc: 'Lembretes automáticos de prazos.' },
                { icon: Calendar, color: '#14B8A6', title: 'Cronograma', desc: 'Calendário integrado ao fluxo.' }
              ].map((feat, i) => (
                <div key={i} className="card" style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1.5rem' }}>
                  <div style={{ background: `${feat.color}15`, color: feat.color, padding: '0.75rem', borderRadius: '12px' }}>
                    <feat.icon size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontWeight: 600, fontSize: '1.05rem', marginBottom: '0.25rem' }}>{feat.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Como funciona */}
        <section id="como-funciona" style={{ padding: '6rem 2rem' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, textAlign: 'center', marginBottom: '4rem', fontFamily: 'var(--font-display)' }}>
              Simples de adotar.
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {[
                { step: '1', title: 'Crie sua conta', desc: 'O cadastro leva menos de 1 minuto.' },
                { step: '2', title: 'Cadastre seu primeiro projeto', desc: 'Defina o escopo, crie as etapas e adicione prazos.' },
                { step: '3', title: 'Convide sua equipe', desc: 'Distribua responsabilidades e anexe os documentos base.' },
                { step: '4', title: 'Acompanhe a evolução', desc: 'Veja tudo acontecer em tempo real no seu Dashboard.' }
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', backgroundColor: 'var(--surface-raised)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--brand-accent)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700, flexShrink: 0 }}>
                    {item.step}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{item.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Benefícios */}
        <section style={{ padding: '6rem 2rem', backgroundColor: 'var(--brand-accent)', color: '#fff' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '4rem', fontFamily: 'var(--font-display)', color: '#fff' }}>
              Resultados que importam.
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
              <div><h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', color: '#fff' }}>Economia de tempo</h3><p style={{ opacity: 0.9 }}>Menos reuniões de alinhamento.</p></div>
              <div><h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', color: '#fff' }}>Maior produtividade</h3><p style={{ opacity: 0.9 }}>Foco exclusivo na execução.</p></div>
              <div><h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', color: '#fff' }}>Comunicação fluida</h3><p style={{ opacity: 0.9 }}>Equipes conectadas e informadas.</p></div>
              <div><h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', color: '#fff' }}>Decisões guiadas</h3><p style={{ opacity: 0.9 }}>Dados reais ao invés de suposições.</p></div>
            </div>
          </div>
        </section>

        {/* 8. Público-alvo */}
        <section style={{ padding: '6rem 2rem' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>Para quem é?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.125rem' }}>Construído para escalar junto com a sua necessidade.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
              {['Profissionais Autônomos', 'Startups', 'Pequenas e Médias Empresas', 'Equipes de Desenvolvimento', 'ONGs', 'Grupos de Pesquisa'].map(tag => (
                <span key={tag} style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--surface-raised)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-full)', fontWeight: 500 }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Diferenciais Competitivos */}
        <section style={{ padding: '6rem 2rem', backgroundColor: 'var(--surface-raised)' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, textAlign: 'center', marginBottom: '4rem', fontFamily: 'var(--font-display)' }}>Por que escolher a Coneccta?</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}><Zap color="var(--brand-accent)" style={{ flexShrink: 0 }} /><div><h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Interface Intuitiva</h4><p style={{ color: 'var(--text-secondary)' }}>Design moderno, livre de distrações.</p></div></div>
              <div style={{ display: 'flex', gap: '1rem' }}><Layers color="var(--brand-accent)" style={{ flexShrink: 0 }} /><div><h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Tudo em um lugar</h4><p style={{ color: 'var(--text-secondary)' }}>Sem dependência de 10 apps diferentes.</p></div></div>
              <div style={{ display: 'flex', gap: '1rem' }}><Shield color="var(--brand-accent)" style={{ flexShrink: 0 }} /><div><h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Segurança Nativa</h4><p style={{ color: 'var(--text-secondary)' }}>Isolamento de dados e armazenamento centralizado.</p></div></div>
              <div style={{ display: 'flex', gap: '1rem' }}><Smartphone color="var(--brand-accent)" style={{ flexShrink: 0 }} /><div><h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>100% Responsivo</h4><p style={{ color: 'var(--text-secondary)' }}>Acesso garantido via desktop ou celular.</p></div></div>
            </div>
          </div>
        </section>

        {/* 10. Demonstração */}
        <section style={{ padding: '6rem 2rem' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '3rem', fontFamily: 'var(--font-display)' }}>Visão de quem faz acontecer.</h2>
            <div style={{ width: '100%', height: '500px', backgroundColor: 'var(--surface-raised)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
               <div style={{ height: '40px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', padding: '0 1rem', gap: '0.5rem' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#EF4444' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#F59E0B' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#10B981' }}></div>
              </div>
              <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--text-tertiary)' }}>
                <div style={{ textAlign: 'center' }}>
                  <LayoutDashboard size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                  <p style={{ fontSize: '1.25rem', fontWeight: 500 }}>Interface do Dashboard</p>
                  <p style={{ fontSize: '0.875rem' }}>Crie sua conta para ver ao vivo.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Prova Social */}
        <section style={{ padding: '4rem 2rem', backgroundColor: 'var(--brand-accent)', color: '#fff', textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <Target size={48} style={{ margin: '0 auto 1.5rem', opacity: 0.9 }} />
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem', color: '#fff' }}>
              Em desenvolvimento ativo por especialistas em tecnologia e gestão de projetos.
            </h2>
            <p style={{ fontSize: '1.125rem', opacity: 0.9 }}>
              Nossa missão é construir a plataforma B2B mais fluida e confiável do mercado brasileiro.
            </p>
          </div>
        </section>

        {/* 12. Preços */}
        <section id="precos" style={{ padding: '6rem 2rem' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>Escolha o plano ideal</h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '3rem' }}>Planos desenhados para o tamanho do seu desafio.</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <div className="card" style={{ padding: '3rem 2rem' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>Gratuito</h3>
                <div style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '2rem', fontFamily: 'var(--font-display)' }}>R$ 0</div>
                <Link to="/register" className="btn btn-secondary" style={{ width: '100%' }}>Criar Conta Grátis</Link>
              </div>
              <div className="card" style={{ padding: '3rem 2rem', borderColor: 'var(--brand-accent)', boxShadow: 'var(--shadow-brand)' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--brand-accent)' }}>Profissional</h3>
                <div style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '2rem', fontFamily: 'var(--font-display)' }}>R$ 49<span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-secondary)' }}>/mês</span></div>
                <Link to="/register" className="btn btn-accent" style={{ width: '100%' }}>Assinar Profissional</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 13. FAQ */}
        <section style={{ padding: '6rem 2rem', backgroundColor: 'var(--surface-raised)' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, textAlign: 'center', marginBottom: '3rem', fontFamily: 'var(--font-display)' }}>Perguntas Frequentes</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { q: 'A plataforma é gratuita?', a: 'Temos um plano 100% gratuito que permite que você gerencie seus primeiros projetos de forma robusta e sem custos.' },
                { q: 'Posso criar projetos em equipe?', a: 'Sim! A Coneccta foi feita para times. Você pode convidar membros e gerenciar permissões facilmente.' },
                { q: 'Meus dados são seguros?', a: 'A segurança é nosso princípio central. Utilizamos isolamento total de informações, criptografia de ponta e regras de segurança de padrão empresarial.' },
                { q: 'Posso acessar pelo celular?', a: 'Totalmente. Nossa interface é responsiva e se adapta perfeitamente a dispositivos móveis.' }
              ].map((faq, i) => (
                <div key={i} className="card" style={{ padding: '1.5rem', cursor: 'pointer' }} onClick={() => toggleFaq(i)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 style={{ fontWeight: 600, fontSize: '1.125rem' }}>{faq.q}</h4>
                    <ChevronDown size={20} style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                  </div>
                  {openFaq === i && <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>{faq.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 14. CTA Final */}
        <section style={{ padding: '8rem 2rem', textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1.5rem', fontFamily: 'var(--font-display)', lineHeight: 1.1 }}>
              Pronto para organizar seus projetos de forma inteligente?
            </h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
              Crie sua conta gratuitamente e transforme a maneira como você gerencia suas ideias e equipes.
            </p>
            <Link to="/register" className="btn btn-primary" style={{ padding: '1.25rem 3rem', fontSize: '1.125rem', borderRadius: 'var(--radius-full)' }}>
              Começar Agora
            </Link>
          </div>
        </section>
      </main>

      {/* 15. Footer */}
      <footer style={{ padding: '4rem 2rem 2rem', backgroundColor: 'var(--surface-raised)', borderTop: '1px solid var(--border-subtle)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '2rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <img src="/logo.png" alt="Coneccta" style={{ height: '36px', width: 'auto' }} />
                <span style={{ fontWeight: 700, fontSize: '1.25rem', fontFamily: 'var(--font-display)' }}>Coneccta.</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '300px' }}>
                O centro do seu universo corporativo. Gestão inteligente, simples e segura.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '4rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <strong style={{ marginBottom: '0.5rem' }}>Plataforma</strong>
                <a href="#funcionalidades" style={{ color: 'var(--text-secondary)' }}>Funcionalidades</a>
                <a href="#precos" style={{ color: 'var(--text-secondary)' }}>Preços</a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <strong style={{ marginBottom: '0.5rem' }}>Legal</strong>
                <a href="#" style={{ color: 'var(--text-secondary)' }}>Termos de Uso</a>
                <a href="#" style={{ color: 'var(--text-secondary)' }}>Política de Privacidade</a>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '0.875rem', paddingTop: '2rem', borderTop: '1px solid var(--border-subtle)' }}>
            &copy; 2026 Coneccta. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
