import { Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/auth/AuthPage.jsx';
import AppShell from './components/layout/AppShell.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/auth/*" element={<AuthPage />} />
      <Route path="/app/*"  element={<AppShell />} />
      <Route path="*"       element={<Navigate to="/auth/login" replace />} />
    </Routes>
  );
}
