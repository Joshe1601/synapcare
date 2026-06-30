import { useLocation, useNavigate } from 'react-router-dom';
import { signOut } from 'aws-amplify/auth';
import * as Ico from '../../assets/icons.jsx';

const CRUMBS = {
  '/app/users':       ['Plataforma', 'Gestión de usuarios'],
  '/app/symptoms':    ['Plataforma', 'Análisis de síntomas'],
  '/app/matching':    ['Plataforma', 'Emparejamiento'],
  '/app/video':       ['Plataforma', 'Videoconsulta'],
  '/app/video/live':  ['Videoconsulta', 'Sesión en curso'],
  '/app/history':     ['Plataforma', 'Historial clínico'],
  '/app/privacy':     ['Cuenta',     'Privacidad'],
};

export default function Topbar({ role, setRole }) {
  const { pathname } = useLocation();
  const navigate     = useNavigate();
  const crumb        = CRUMBS[pathname] ?? ['SynapCare', 'Inicio'];

  const handleLogout = async () => {
    await signOut();
    navigate('/auth/login', { replace: true });
  };

  return (
    <header className="topbar">
      <div className="topbar-crumb">
        <span>{crumb[0]}</span>
        <span className="sep">/</span>
        <span className="current">{crumb[1]}</span>
      </div>

      <div className="spacer"/>

      <div className="role-switch">
        <button className={role === 'patient' ? 'active' : ''} onClick={() => setRole('patient')}>Paciente</button>
        <button className={role === 'pro'     ? 'active' : ''} onClick={() => setRole('pro')}>Profesional</button>
      </div>

      <button className="topbar-btn" title="Notificaciones">
        <Ico.Bell width="15" height="15"/>
        <span className="topbar-notif-dot"/>
      </button>

      <button className="topbar-btn" title="Ajustes">
        <Ico.Settings width="15" height="15"/>
      </button>

      <div className="topbar-avatar" title="Perfil">
        {role === 'pro' ? 'AV' : 'MF'}
      </div>

      <button
        className="topbar-btn"
        title="Cerrar sesión"
        onClick={handleLogout}
        style={{ color: 'var(--accent)' }}
      >
        <Ico.Back width="15" height="15" style={{ transform: 'scaleX(-1)' }}/>
      </button>
    </header>
  );
}
