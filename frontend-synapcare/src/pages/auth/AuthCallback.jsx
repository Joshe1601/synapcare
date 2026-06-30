import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser } from 'aws-amplify/auth';
import { Hub } from 'aws-amplify/utils';

// Cognito redirige aquí tras OAuth con ?code=...&state=...
// Amplify intercepta automáticamente esos params y canjea el código por tokens.
// Solo necesitamos esperar el evento Hub 'signedIn' y redirigir.
export default function AuthCallback() {
  const navigate = useNavigate();
  const [msg, setMsg]   = useState('Verificando sesión…');
  const [error, setErr] = useState('');

  useEffect(() => {
    // Amplify v6 procesa el code grant automáticamente al montar
    const unsubscribe = Hub.listen('auth', ({ payload }) => {
      switch (payload.event) {
        case 'signedIn':
          navigate('/app/users', { replace: true });
          break;
        case 'signInWithRedirect_failure':
          setErr('Error al iniciar sesión con el proveedor externo.');
          setMsg('');
          break;
        default:
          break;
      }
    });

    // Si el usuario ya tenía sesión activa (ej: refresca la página en /inicio)
    getCurrentUser()
      .then(() => navigate('/app/users', { replace: true }))
      .catch(() => setMsg('Completando autenticación…'));

    return unsubscribe;
  }, [navigate]);

  return (
    <div style={{
      display: 'grid', placeItems: 'center', height: '100vh',
      fontFamily: 'var(--sans, system-ui)', color: 'var(--ink-3, #666)',
      gap: 12,
    }}>
      {msg && (
        <>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
            stroke="var(--accent,#E2231A)" strokeWidth="2" strokeLinecap="round">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
          </svg>
          <span style={{ fontSize: 14 }}>{msg}</span>
        </>
      )}
      {error && (
        <div style={{ color: 'var(--accent,#E2231A)', fontSize: 14, textAlign: 'center', maxWidth: 320 }}>
          {error}
          <br />
          <a href="/auth/login" style={{ color: 'inherit', textDecoration: 'underline', marginTop: 8, display: 'inline-block' }}>
            Volver al inicio de sesión
          </a>
        </div>
      )}
    </div>
  );
}
