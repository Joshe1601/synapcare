import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Ico from '../../assets/icons.jsx';

const UPCOMING = [
  {
    id: 'SC-2026-06-26-0045',
    sessionNum: '05',
    date: 'Jue 26 jun 2026',
    dateShort: '26 jun',
    time: '10:00 – 10:50',
    pro: 'Dra. Astrid Velarde',
    specialty: 'Psicología clínica',
    duration: '50 min',
    type: 'virtual',
    motivo: 'Seguimiento ansiedad ocupacional',
    status: 'confirmed',
    daysLeft: 8,
  },
  {
    id: 'SC-2026-07-10-0051',
    sessionNum: '06',
    date: 'Jue 10 jul 2026',
    dateShort: '10 jul',
    time: '10:00 – 10:50',
    pro: 'Dra. Astrid Velarde',
    specialty: 'Psicología clínica',
    duration: '50 min',
    type: 'virtual',
    motivo: 'Seguimiento TCC · revisión de registro',
    status: 'confirmed',
    daysLeft: 22,
  },
  {
    id: 'SC-2026-07-24-0058',
    sessionNum: '07',
    date: 'Vie 24 jul 2026',
    dateShort: '24 jul',
    time: '09:30 – 10:10',
    pro: 'Dr. Carlos Méndez',
    specialty: 'Medicina general',
    duration: '40 min',
    type: 'virtual',
    motivo: 'Control y evaluación de seguimiento',
    status: 'pending',
    daysLeft: 36,
  },
];

const HISTORY = [
  {
    id: 'SC-2026-06-12-0042',
    sessionNum: '04',
    date: '12 jun 2026',
    time: '10:00 – 10:50',
    pro: 'Dra. Astrid Velarde',
    specialty: 'Psicología clínica',
    duration: '50 min',
    type: 'virtual',
    diagnosis: 'Ansiedad situacional · Insomnio',
    status: 'completed',
  },
  {
    id: 'SC-2026-05-29-0031',
    sessionNum: '03',
    date: '29 may 2026',
    time: '11:00 – 11:50',
    pro: 'Dra. Astrid Velarde',
    specialty: 'Psicología clínica',
    duration: '50 min',
    type: 'virtual',
    diagnosis: 'Ansiedad situacional · Insomnio',
    status: 'completed',
  },
  {
    id: 'SC-2026-05-15-0019',
    sessionNum: '02',
    date: '15 may 2026',
    time: '15:00 – 15:40',
    pro: 'Dr. Carlos Méndez',
    specialty: 'Medicina general',
    duration: '40 min',
    type: 'virtual',
    diagnosis: 'Palpitaciones funcionales',
    status: 'completed',
  },
  {
    id: 'SC-2026-04-30-0007',
    sessionNum: '01',
    date: '30 abr 2026',
    time: '09:00 – 09:50',
    pro: 'Psic. Marco Sullca',
    specialty: 'Psicología organizacional',
    duration: '50 min',
    type: 'presencial',
    diagnosis: 'Estrés laboral · Burnout inicial',
    status: 'completed',
  },
];

/* ─── Upcoming session card ──────────────────────────────────── */
function UpcomingCard({ session, isNext, idx }) {
  const navigate = useNavigate();

  return (
    <div
      className={`card anim-fade-up d${idx + 1}`}
      style={{
        border: isNext ? '1.5px solid var(--ink)' : '1px solid var(--line)',
        boxShadow: isNext ? 'var(--shadow-md)' : undefined,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {isNext && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: 3, background: 'var(--accent)',
          borderRadius: '14px 14px 0 0',
        }}/>
      )}

      <div className="between" style={{ alignItems: 'flex-start', gap: 16 }}>
        {/* Date block */}
        <div style={{
          flexShrink: 0,
          width: 56, textAlign: 'center',
          background: isNext ? 'var(--accent-soft)' : 'var(--bg-2)',
          border: `1px solid ${isNext ? 'transparent' : 'var(--line)'}`,
          borderRadius: 10,
          padding: '8px 6px',
        }}>
          <div style={{
            fontFamily: 'var(--display)',
            fontSize: 26,
            lineHeight: 1,
            color: isNext ? 'var(--accent-ink)' : 'var(--ink)',
          }}>
            {session.dateShort.split(' ')[0]}
          </div>
          <div style={{
            fontFamily: 'var(--mono)',
            fontSize: 10,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: isNext ? 'var(--accent-ink)' : 'var(--muted)',
            marginTop: 3,
          }}>
            {session.dateShort.split(' ')[1]}
          </div>
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="between" style={{ alignItems: 'flex-start', marginBottom: 6 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14.5, lineHeight: 1.25 }}>{session.pro}</div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>
                {session.specialty}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
              {isNext && (
                <span className="tag accent">
                  <span className="pulse-dot" style={{ width: 5, height: 5 }}/> Próxima
                </span>
              )}
              <span className={`tag ${session.type === 'virtual' ? 'lavender' : 'mint'}`}>
                {session.type}
              </span>
              <span className={`tag ${session.status === 'confirmed' ? 'mint' : 'amber'}`}>
                {session.status === 'confirmed' ? 'Confirmada' : 'Pendiente'}
              </span>
            </div>
          </div>

          <div className="kv" style={{ fontSize: 12.5, marginBottom: 12 }}>
            <dt>Fecha</dt>    <dd>{session.date} · {session.time}</dd>
            <dt>Duración</dt> <dd>{session.duration}</dd>
            <dt>Motivo</dt>   <dd>{session.motivo}</dd>
            <dt>ID sesión</dt><dd className="mono" style={{ fontSize: 10.5 }}>{session.id}</dd>
          </div>

          <div className="between" style={{ alignItems: 'center' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--muted)', letterSpacing: '0.04em' }}>
              Sesión {session.sessionNum} · en {session.daysLeft} días
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn sm ghost" style={{ color: 'var(--ink-3)' }}>
                Reprogramar
              </button>
              <button
                className={`btn sm ${isNext ? 'accent' : 'primary'}`}
                onClick={() => navigate('/app/video/live')}
              >
                <Ico.Video width="12" height="12"/> Unirse
                <Ico.Arrow className="arrow" width="11" height="11"/>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── History session row ────────────────────────────────────── */
function HistoryRow({ session, idx }) {
  return (
    <div
      className={`anim-fade-up d${idx + 1}`}
      style={{
        display: 'grid',
        gridTemplateColumns: '48px 1fr auto',
        gap: '14px 16px',
        alignItems: 'center',
        padding: '13px 18px',
        background: 'var(--card)',
        border: '1px solid var(--line)',
        borderRadius: 'var(--radius)',
        opacity: 0.82,
      }}
    >
      {/* Session number badge */}
      <div style={{
        width: 40, height: 40,
        borderRadius: 10,
        background: 'var(--bg-2)',
        border: '1px solid var(--line)',
        display: 'grid', placeItems: 'center',
        fontFamily: 'var(--display)',
        fontSize: 18,
        color: 'var(--ink-2)',
      }}>
        {session.sessionNum}
      </div>

      {/* Info */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
          <span style={{ fontWeight: 600, fontSize: 13.5 }}>{session.pro}</span>
          <span style={{ color: 'var(--muted)', fontSize: 11 }}>·</span>
          <span style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>{session.specialty}</span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.03em' }}>
            {session.date} · {session.time} · {session.duration}
          </span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>{session.diagnosis}</div>
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexShrink: 0 }}>
        <span className={`tag ${session.type === 'virtual' ? 'lavender' : 'mint'}`}>{session.type}</span>
        <span className="tag mint">
          <Ico.Check width="9" height="9"/> Completada
        </span>
      </div>
    </div>
  );
}

/* ─── VideoListPage ──────────────────────────────────────────── */
export default function VideoListPage() {
  const [tab, setTab] = useState('upcoming');

  return (
    <div>
      <div className="tag-row">
        <span className="tag accent">Módulo 04</span>
        <span className="tag">RF-12 · RF-13 · RF-14</span>
        <span className="tag lavender">
          <Ico.Video width="10" height="10" style={{ verticalAlign: -1, marginRight: 3 }}/>
          WebRTC · E2E
        </span>
        <span className="tag">Cifrado · Bitrate adaptativo</span>
      </div>

      <div className="module-head">
        <div>
          <h1>Tus <em>videoconsultas</em>.</h1>
          <p className="sub">Gestiona tus sesiones programadas y revisa el historial de consultas anteriores. Cifrado extremo a extremo en todas tus sesiones.</p>
        </div>
        <div className="module-head-right">
          <button className="btn">
            <Ico.Plus width="14" height="14"/> Agendar sesión
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stat-grid" style={{ marginBottom: 24 }}>
        {[
          { k: 'Próximas sesiones',  v: String(UPCOMING.length), d: 'Confirmadas y pendientes' },
          { k: 'Sesiones realizadas',v: String(HISTORY.length),  d: 'Historial completo' },
          { k: 'Próxima sesión',     v: '8d',                    d: `${UPCOMING[0].date}` },
          { k: 'Profesionales',      v: '3',                     d: 'Distintas especialidades' },
        ].map((st, i) => (
          <div key={i} className="stat-tile">
            <div className="k">{st.k}</div>
            <div className="v">{st.v}</div>
            <div className="d">{st.d}</div>
          </div>
        ))}
      </div>

      {/* Section tabs */}
      <div className="filter-tabs" style={{ marginBottom: 20, maxWidth: 360 }}>
        <button
          className={`filter-tab ${tab === 'upcoming' ? 'active' : ''}`}
          style={{ flex: 1, textAlign: 'center' }}
          onClick={() => setTab('upcoming')}
        >
          Próximas · {UPCOMING.length}
        </button>
        <button
          className={`filter-tab ${tab === 'history' ? 'active' : ''}`}
          style={{ flex: 1, textAlign: 'center' }}
          onClick={() => setTab('history')}
        >
          Historial · {HISTORY.length}
        </button>
      </div>

      {/* Upcoming sessions */}
      {tab === 'upcoming' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{
            fontFamily: 'var(--mono)',
            fontSize: 9.5,
            letterSpacing: '0.10em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            marginBottom: 2,
          }}>
            {UPCOMING.length} sesiones agendadas · ordenadas por fecha
          </div>
          {UPCOMING.map((session, idx) => (
            <UpcomingCard
              key={session.id}
              session={session}
              isNext={idx === 0}
              idx={idx}
            />
          ))}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            padding: '20px 0 4px',
            borderTop: '1px dashed var(--line)',
            marginTop: 4,
          }}>
            <Ico.Plus width="13" height="13" style={{ color: 'var(--muted)' }}/>
            <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>
              ¿Necesitas otra sesión?
            </span>
            <button className="btn sm">Agendar nueva sesión <Ico.Arrow className="arrow" width="11" height="11"/></button>
          </div>
        </div>
      )}

      {/* History */}
      {tab === 'history' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{
            fontFamily: 'var(--mono)',
            fontSize: 9.5,
            letterSpacing: '0.10em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            marginBottom: 2,
          }}>
            {HISTORY.length} sesiones completadas · más reciente primero
          </div>
          {HISTORY.map((session, idx) => (
            <HistoryRow key={session.id} session={session} idx={idx} />
          ))}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            paddingTop: 16,
            borderTop: '1px dashed var(--line)',
            marginTop: 4,
          }}>
            <button
              className="btn sm"
              onClick={() => navigate('/app/history')}
              style={{ color: 'var(--ink-3)' }}
            >
              <Ico.History width="13" height="13"/> Ver historial clínico completo
              <Ico.Arrow className="arrow" width="11" height="11"/>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
