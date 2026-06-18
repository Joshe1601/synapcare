import { useNavigate, useLocation } from 'react-router-dom';
import * as Ico from '../../assets/icons.jsx';

const NAV = [
  { path: '/app/users',    label: 'Gestión de usuarios',  icon: <Ico.Users   width="16" height="16"/>, num: '01', badge: null },
  { path: '/app/symptoms', label: 'Análisis de síntomas', icon: <Ico.Sparkle width="16" height="16"/>, num: '02', badge: '3'  },
  { path: '/app/matching', label: 'Emparejamiento',       icon: <Ico.Match   width="16" height="16"/>, num: '03', badge: null },
  { path: '/app/video',    label: 'Videoconsulta',        icon: <Ico.Video   width="16" height="16"/>, num: '04', badge: null },
  { path: '/app/history',  label: 'Historial clínico',   icon: <Ico.History width="16" height="16"/>, num: '05', badge: null },
];

export default function Sidebar({ role }) {
  const navigate      = useNavigate();
  const { pathname }  = useLocation();

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="sidebar-brand-mark"><Ico.Mark/></div>
        <div className="sidebar-brand-text">
          <div className="brand-name">Synap<em>Care</em></div>
          <div className="brand-sub">Telesalud · IA</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <div className="nav-section-label">Plataforma</div>
        {NAV.map(item => (
          <button key={item.path}
            className={`nav-item ${pathname.startsWith(item.path) ? 'active' : ''}`}
            onClick={() => navigate(item.path)}>
            <span className="nav-item-icon">{item.icon}</span>
            <span className="nav-item-text">{item.label}</span>
            {item.badge
              ? <span className="nav-badge">{item.badge}</span>
              : <span className="nav-item-num">{item.num}</span>}
          </button>
        ))}

        <div className="nav-section-label" style={{ marginTop: 8 }}>Cuenta</div>
        <button className={`nav-item ${pathname === '/app/privacy' ? 'active' : ''}`} onClick={() => navigate('/app/privacy')}>
          <span className="nav-item-icon"><Ico.Shield width="16" height="16"/></span>
          <span className="nav-item-text">Privacidad</span>
        </button>
        <button className="nav-item" onClick={() => {}}>
          <span className="nav-item-icon"><Ico.Settings width="16" height="16"/></span>
          <span className="nav-item-text">Ajustes</span>
        </button>
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-user-avatar">{role === 'pro' ? 'AV' : 'MF'}</div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">{role === 'pro' ? 'Dra. Astrid Velarde' : 'María F. Quispe'}</div>
            <div className="sidebar-user-role">{role === 'pro' ? 'Profesional · CPsP 18 432' : 'Paciente'}</div>
          </div>
          <button style={{ color: 'var(--muted)', padding: 4 }} title="Cerrar sesión">
            <Ico.LogOut width="14" height="14"/>
          </button>
        </div>
        <div className="sidebar-status">
          <span className="dot"/>
          <span>Sistema operativo · v0.5.0</span>
        </div>
      </div>
    </aside>
  );
}
