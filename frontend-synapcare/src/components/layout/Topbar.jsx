import { useLocation } from 'react-router-dom';
import * as Ico from '../../assets/icons.jsx';

const CRUMBS = {
  '/app/users':    ['Plataforma', 'Gestión de usuarios'],
  '/app/symptoms': ['Plataforma', 'Análisis de síntomas'],
  '/app/matching': ['Plataforma', 'Emparejamiento'],
  '/app/video':    ['Plataforma', 'Videoconsulta'],
  '/app/history':  ['Plataforma', 'Historial clínico'],
  '/app/privacy':  ['Cuenta',     'Privacidad'],
};

export default function Topbar({ role, setRole }) {
  const { pathname } = useLocation();
  const crumb = CRUMBS[pathname] ?? ['SynapCare', 'Inicio'];

  return (
    <header className="topbar">
      {/* Breadcrumb */}
      <div className="topbar-crumb">
        <span>{crumb[0]}</span>
        <span className="sep">/</span>
        <span className="current">{crumb[1]}</span>
      </div>

      <div className="spacer"/>

      {/* Role toggle */}
      <div className="role-switch">
        <button className={role === 'patient' ? 'active' : ''} onClick={() => setRole('patient')}>Paciente</button>
        <button className={role === 'pro'     ? 'active' : ''} onClick={() => setRole('pro')}>Profesional</button>
      </div>

      {/* Notification */}
      <button className="topbar-btn" title="Notificaciones">
        <Ico.Bell width="15" height="15"/>
        <span className="topbar-notif-dot"/>
      </button>

      {/* Settings */}
      <button className="topbar-btn" title="Ajustes">
        <Ico.Settings width="15" height="15"/>
      </button>

      {/* Avatar */}
      <div className="topbar-avatar" title="Perfil">
        {role === 'pro' ? 'AV' : 'MF'}
      </div>
    </header>
  );
}
