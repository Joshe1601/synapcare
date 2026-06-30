import { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar        from './Sidebar.jsx';
import Topbar         from './Topbar.jsx';
import UsersPage      from '../../pages/app/UsersPage.jsx';
import SymptomsPage   from '../../pages/app/SymptomsPage.jsx';
import MatchingPage   from '../../pages/app/MatchingPage.jsx';
import VideoListPage  from '../../pages/app/VideoListPage.jsx';
import VideoPage      from '../../pages/app/VideoPage.jsx';
import HistoryPage    from '../../pages/app/HistoryPage.jsx';
import PrivacyPage    from '../../pages/app/PrivacyPage.jsx';

export default function AppShell() {
  const [role, setRole] = useState('patient');
  const location = useLocation();

  return (
    <div className="app-shell">
      <Sidebar role={role}/>
      <div className="main" style={{ gridColumn: 2, gridRow: '1 / -1', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <Topbar role={role} setRole={setRole}/>
        <div className="stage">
          <div key={location.key} className="stage-inner page-enter">
            <Routes>
              <Route path="users"        element={<UsersPage    role={role}/>}/>
              <Route path="symptoms"     element={<SymptomsPage role={role}/>}/>
              <Route path="matching"     element={<MatchingPage/>}/>
              <Route path="video"        element={<VideoListPage/>}/>
              <Route path="video/live"   element={<VideoPage/>}/>
              <Route path="history"      element={<HistoryPage/>}/>
              <Route path="privacy"      element={<PrivacyPage/>}/>
              <Route path="*"            element={<Navigate to="users" replace/>}/>
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}
