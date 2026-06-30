import { useState } from 'react';
import * as Ico from '../../assets/icons.jsx';

const SESSIONS = [
  {
    id: 'SC-2026-06-12-0042',
    date: '12 jun 2026',
    time: '10:00 – 10:50',
    pro: 'Dra. Astrid Velarde',
    specialty: 'Psicología clínica',
    duration: '50 min',
    type: 'virtual',
    diagnosis: 'Ansiedad situacional · Insomnio',
    vitals: { pa: '118/76', fc: '82 bpm', spo2: '98%', peso: '58 kg', temp: '36.4°C' },
    notes: 'Paciente reporta mejoría leve en calidad del sueño. Técnicas de relajación progresiva y respiración diafragmática aplicadas. Se mantiene patrón de despertar nocturno a las 4am, aunque con menor frecuencia (4→2 veces por semana). Plan terapéutico: continuar con TCC para insomnio, introducir registro de pensamientos automáticos. Próxima sesión en 2 semanas.',
    consent: { signed: true, date: '10 jun 2026', version: 'CI-v2.1' },
    docs: ['Resumen sesión 04.pdf', 'Cuestionario GAD-7.pdf'],
  },
  {
    id: 'SC-2026-05-29-0031',
    date: '29 may 2026',
    time: '11:00 – 11:50',
    pro: 'Dra. Astrid Velarde',
    specialty: 'Psicología clínica',
    duration: '50 min',
    type: 'virtual',
    diagnosis: 'Ansiedad situacional · Insomnio',
    vitals: { pa: '122/80', fc: '88 bpm', spo2: '97%', peso: '58 kg', temp: '36.6°C' },
    notes: 'Primera sesión de seguimiento post-evaluación. Paciente cooperativa, con buena capacidad de introspección. Establece conexión entre inicio del nuevo cargo y síntomas actuales. Se inicia psicoeducación sobre el ciclo sueño-ansiedad.',
    consent: { signed: true, date: '29 may 2026', version: 'CI-v2.1' },
    docs: ['Evaluación inicial.pdf'],
  },
  {
    id: 'SC-2026-05-15-0019',
    date: '15 may 2026',
    time: '15:00 – 15:40',
    pro: 'Dr. Carlos Méndez',
    specialty: 'Medicina general',
    duration: '40 min',
    type: 'virtual',
    diagnosis: 'Palpitaciones funcionales · Descartado origen cardíaco',
    vitals: { pa: '120/78', fc: '84 bpm', spo2: '98%', peso: '58 kg', temp: '36.5°C' },
    notes: 'Evaluación cardiológica básica. EKG en reposo dentro de parámetros normales. Holter 24h no revela arritmia significativa. Palpitaciones clasificadas como funcionales, asociadas a ansiedad. Derivación a psicología confirmada.',
    consent: { signed: true, date: '15 may 2026', version: 'CI-v2.1' },
    docs: ['EKG reposo.pdf', 'Informe Holter.pdf'],
  },
  {
    id: 'SC-2026-04-30-0007',
    date: '30 abr 2026',
    time: '09:00 – 09:50',
    pro: 'Psic. Marco Sullca',
    specialty: 'Psicología organizacional',
    duration: '50 min',
    type: 'presencial',
    diagnosis: 'Estrés laboral · Burnout inicial',
    vitals: null,
    notes: 'Evaluación inicial en contexto de burnout ocupacional. Paciente en etapa de adaptación a rol directivo. Se aplica Maslach Burnout Inventory (MBI-GS): puntuación leve-moderada. Se establecen metas terapéuticas y frecuencia de sesiones.',
    consent: { signed: true, date: '30 abr 2026', version: 'CI-v2.0' },
    docs: ['MBI-GS resultado.pdf'],
  },
];

/* ─── Session card in timeline ───────────────────────────────── */
function SessionCard({ session, selected, onClick, className }) {
  return (
    <div className={`history-row ${selected ? 'selected' : ''} ${className || ''}`} onClick={onClick}>
      <div className="history-timeline-dot"
        style={{ background: session.type === 'virtual' ? 'var(--lavender)' : 'var(--mint)' }}/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="between" style={{ alignItems: 'flex-start' }}>
          <div style={{ fontWeight: 600, fontSize: 13.5, lineHeight: 1.3 }}>{session.pro}</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.04em', flexShrink: 0, marginLeft: 8 }}>{session.date}</div>
        </div>
        <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 3 }}>{session.specialty} · {session.duration}</div>
        <div style={{ display: 'flex', gap: 5, marginTop: 7 }}>
          <span className={`tag ${session.type === 'virtual' ? 'lavender' : 'mint'}`}>{session.type}</span>
          <span className="tag mint">completada</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Session detail panel ───────────────────────────────────── */
function SessionDetail({ session }) {
  if (!session) return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 420, gap: 14, color: 'var(--muted)', textAlign: 'center' }}>
      <Ico.History width="40" height="40"/>
      <div style={{ fontSize: 13, maxWidth: '26ch', lineHeight: 1.55 }}>Selecciona una sesión para ver el detalle clínico</div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Header */}
      <div className="card">
        <div className="between" style={{ marginBottom: 14 }}>
          <div>
            <div className="card-title">{session.pro}</div>
            <div className="card-sub">{session.specialty} · {session.date} · {session.time}</div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
            <span className={`tag ${session.type === 'virtual' ? 'lavender' : 'mint'}`}>{session.type}</span>
            <button className="btn sm"><Ico.Download width="12" height="12"/> Exportar</button>
          </div>
        </div>
        <div className="kv" style={{ fontSize: 13 }}>
          <dt>Diagnóstico orientativo</dt> <dd>{session.diagnosis}</dd>
          <dt>ID de sesión</dt>            <dd className="mono" style={{ fontSize: 11 }}>{session.id}</dd>
          <dt>Duración</dt>                <dd>{session.duration}</dd>
        </div>
      </div>

      {/* Vitals */}
      {session.vitals && (
        <div className="card">
          <div className="rag-card-label" style={{ marginBottom: 12 }}>Signos vitales · RF-15</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
            {[
              { k: 'P. Arterial', v: session.vitals.pa },
              { k: 'Frec. Card.', v: session.vitals.fc },
              { k: 'SpO₂',       v: session.vitals.spo2 },
              { k: 'Peso',       v: session.vitals.peso },
              { k: 'Temp.',      v: session.vitals.temp },
            ].map((vital, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '12px 6px', background: 'var(--bg-2)', borderRadius: 10 }}>
                <div style={{ fontFamily: 'var(--display)', fontSize: 19, lineHeight: 1.1, marginBottom: 4 }}>{vital.v}</div>
                <div style={{ fontSize: 9.5, color: 'var(--muted)', fontFamily: 'var(--mono)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{vital.k}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notes */}
      <div className="card">
        <div className="rag-card-label" style={{ marginBottom: 8 }}>Notas clínicas · RF-16</div>
        <div style={{ fontSize: 13.5, lineHeight: 1.65, color: 'var(--ink-2)' }}>{session.notes}</div>
      </div>

      {/* Consent */}
      <div className="card">
        <div className="between">
          <div>
            <div className="rag-card-label" style={{ marginBottom: 4 }}>Consentimiento informado · RF-17</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>
              {session.consent.signed ? `Firmado el ${session.consent.date}` : 'Pendiente de firma'} · versión {session.consent.version}
            </div>
          </div>
          <span className={`tag ${session.consent.signed ? 'mint' : 'amber'}`}>
            {session.consent.signed
              ? <><Ico.Check width="10" height="10"/> Firmado</>
              : 'Pendiente'}
          </span>
        </div>
      </div>

      {/* Documents */}
      {session.docs?.length > 0 && (
        <div className="card">
          <div className="rag-card-label" style={{ marginBottom: 10 }}>Documentos adjuntos</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {session.docs.map((doc, i) => (
              <div key={i} className="between" style={{ padding: '8px 10px', background: 'var(--bg-2)', borderRadius: 9 }}>
                <div className="row" style={{ gap: 8 }}>
                  <Ico.Doc width="14" height="14" style={{ color: 'var(--muted)' }}/>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{doc}</span>
                </div>
                <button className="btn sm ghost"><Ico.Download width="12" height="12"/></button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── HistoryPage ────────────────────────────────────────────── */
export default function HistoryPage() {
  const [selected, setSelected] = useState(SESSIONS[0]);
  const [filter,   setFilter]   = useState('Todas');

  return (
    <div>
      <div className="tag-row">
        <span className="tag accent">Módulo 05</span>
        <span className="tag">RF-15 · RF-16 · RF-17</span>
        <span className="tag lavender">
          <Ico.History width="10" height="10" style={{ verticalAlign: -1, marginRight: 3 }}/>
          Historial clínico
        </span>
      </div>

      <div className="module-head">
        <div>
          <h1>Tu historial de <em>consultas</em>.</h1>
          <p className="sub">Registro cronológico con signos vitales, notas clínicas y consentimientos. Toda tu atención en un solo lugar.</p>
        </div>
        <div className="module-head-right">
          <button className="btn"><Ico.Download width="14" height="14"/> Exportar todo</button>
        </div>
      </div>

      {/* Stats */}
      <div className="stat-grid" style={{ marginBottom: 22 }}>
        {[
          { k: 'Consultas totales',  v: '4',      d: 'Desde abr. 2026' },
          { k: 'Profesionales',      v: '3',      d: 'Distintas especialidades' },
          { k: 'Horas de atención',  v: '3h 10m', d: 'Tiempo acumulado' },
          { k: 'Consentimientos',    v: '4 / 4',  d: 'Todos firmados' },
        ].map((st, i) => (
          <div key={i} className="stat-tile">
            <div className="k">{st.k}</div>
            <div className="v">{st.v}</div>
            <div className="d">{st.d}</div>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <div className="users-toolbar" style={{ marginBottom: 18 }}>
        <div className="filter-tabs">
          {['Todas', 'Virtual', 'Presencial', 'Psicología', 'Medicina'].map(f => (
            <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="search-bar">
          <Ico.Search width="14" height="14"/>
          <input placeholder="Buscar por profesional o diagnóstico…"/>
        </div>
      </div>

      {/* Timeline + detail */}
      <div className="split-2" style={{ gridTemplateColumns: '320px 1fr' }}>
        {/* Timeline */}
        <div style={{ position: 'sticky', top: 0 }}>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--line)' }}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 16, fontWeight: 400 }}>Línea de tiempo</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>{SESSIONS.length} sesiones · más reciente primero</div>
            </div>
            <div style={{ position: 'relative' }}>
              {/* Vertical line */}
              <div style={{ position: 'absolute', left: 27, top: 18, bottom: 18, width: 1, background: 'var(--line)', zIndex: 0 }}/>
              {SESSIONS.map((s, idx) => (
                <SessionCard key={s.id} session={s} selected={selected?.id === s.id} onClick={() => setSelected(s)}
                  className={`anim-fade-up d${idx + 1}`}/>
              ))}
            </div>
          </div>
        </div>

        {/* Detail — key triggers slide-in on session change */}
        <div key={selected?.id ?? 'none'} className="anim-slide-r">
          <SessionDetail session={selected}/>
        </div>
      </div>
    </div>
  );
}
