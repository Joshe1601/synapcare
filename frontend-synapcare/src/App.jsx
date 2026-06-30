import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { getCurrentUser } from 'aws-amplify/auth';
import AuthPage     from './pages/auth/AuthPage.jsx';
import AuthCallback from './pages/auth/AuthCallback.jsx';
import AppShell     from './components/layout/AppShell.jsx';

// Rutas protegidas: redirige al login si no hay sesión activa
function ProtectedRoute({ children }) {
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (import.meta.env.VITE_SKIP_AUTH === 'true') { setStatus('ok'); return; }
    getCurrentUser()
      .then(() => setStatus('ok'))
      .catch(() => setStatus('unauth'));
  }, []);

  if (status === 'loading') return null;
  if (status === 'unauth')  return <Navigate to="/auth/login" replace />;
  return children;
}

// Rutas públicas: redirige al app si ya hay sesión activa
function PublicRoute({ children }) {
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (import.meta.env.VITE_SKIP_AUTH === 'true') { setStatus('guest'); return; }
    getCurrentUser()
      .then(() => setStatus('auth'))
      .catch(() => setStatus('guest'));
  }, []);

  if (status === 'loading') return null;
  if (status === 'auth')    return <Navigate to="/app/users" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      {/* Callback OAuth — Cognito redirige aquí tras Google */}
      <Route path="/inicio" element={<AuthCallback />} />

      {/* Rutas públicas: bloquean acceso si ya está logueado */}
      <Route path="/auth/*" element={
        <PublicRoute>
          <AuthPage />
        </PublicRoute>
      }/>

      {/* Rutas protegidas: requieren sesión activa */}
      <Route path="/app/*" element={
        <ProtectedRoute>
          <AppShell />
        </ProtectedRoute>
      }/>

      <Route path="*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  );
}
