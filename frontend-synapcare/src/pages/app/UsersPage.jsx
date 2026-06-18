import { useState } from 'react';
import * as Ico from '../../assets/icons.jsx';

/* ─────────── helpers ─────────── */
function Avatar({ initials, size = 40 }) {
  return (
    <div className="avatar" style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {initials}
    </div>
  );
}

function RatingBars({ metrics }) {
  return (
    <div className="rating-bar">
      {metrics.map((m, i) => (
        <div key={i} className="rating-bar-item">
          <div className="between" style={{ marginBottom: 4 }}>
            <span style={{ fontSize: 12.5 }}>{m.l}</span>
            <span className="mono" style={{ fontSize: 10.5, color: 'var(--muted)' }}>{Math.round(m.v * 100)}%</span>
          </div>
          <div className="rating-bar-track">
            <div className="rating-bar-fill" style={{ width: `${m.v * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─────────── PatientProfile ─────────── */
function PatientProfile() {
  const [conditions, setConditions] = useState(['Hipertensión leve', 'Insomnio episódico']);

  return (
    <div className="split-2">
      {/* Main column */}
      <div className="col">
        <div className="card">
          <div className="between" style={{ marginBottom: 16 }}>
            <div className="row" style={{ gap: 14 }}>
              <Avatar initials="MF" size={52} />
              <div>
                <div className="card-title" style={{ margin: 0 }}>María Fernanda Quispe Ramos</div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 3 }}>
                  DNI 46 287 119 · Lima Metropolitana · 33 años
                </div>
              </div>
            </div>
            <span className="tag mint">
              <span className="pulse-dot" style={{ width: 6, height: 6 }} />
              Verificado
            </span>
          </div>

          <div className="divider" style={{ margin: '0 0 16px' }} />

          <div className="profile-grid">
            <div className="field"><label className="field-label">Nombre completo</label><input type="text" defaultValue="María Fernanda Quispe Ramos"/></div>
            <div className="field"><label className="field-label">DNI</label><input type="text" defaultValue="46 287 119"/></div>
            <div className="field"><label className="field-label">Correo electrónico</label><input type="email" defaultValue="mf.quispe@correo.pe"/></div>
            <div className="field"><label className="field-label">Fecha de nacimiento</label><input type="date" defaultValue="1992-04-18"/></div>
            <div className="field">
              <label className="field-label">Sexo biológico</label>
              <select defaultValue="F"><option value="F">Femenino</option><option value="M">Masculino</option><option value="O">Otro</option></select>
            </div>
            <div className="field">
              <label className="field-label">Ciudad</label>
              <select defaultValue="lima"><option value="lima">Lima</option><option value="arequipa">Arequipa</option><option value="cusco">Cusco</option></select>
            </div>
          </div>

          <div className="divider" />

          <div style={{ marginBottom: 12 }}>
            <div className="field-label" style={{ marginBottom: 8 }}>Condiciones previas declaradas</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {conditions.map((c, i) => (
                <span key={i} className="chip on">
                  {c}
                  <span style={{ opacity: 0.5, marginLeft: 4, cursor: 'pointer' }}
                    onClick={() => setConditions(cs => cs.filter((_, j) => j !== i))}>×</span>
                </span>
              ))}
              <span className="chip"><Ico.Plus width="10" height="10"/> Añadir</span>
            </div>
          </div>

          <div className="field">
            <label className="field-label">Alergias / medicación habitual</label>
            <textarea defaultValue="Ibuprofeno (intolerancia gástrica). Suplementación de magnesio nocturno." rows="2"/>
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 18, justifyContent: 'flex-end' }}>
            <button className="btn">Cancelar</button>
            <button className="btn primary">Guardar cambios</button>
          </div>
        </div>

        {/* Auth & security */}
        <div className="card">
          <div className="card-title">Autenticación y seguridad</div>
          <div className="card-sub">RF-01 · Cognito User Pools — sesión cifrada TLS 1.3</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { icon: 'G', label: 'Google OAuth 2.0', sub: 'mf.quispe@gmail.com', status: 'Activo', statusClass: 'mint' },
              { icon: <Ico.Lock width="14" height="14"/>, label: '2FA · SMS', sub: '+51 ··· ··· 412', status: 'Configurar', statusClass: '' },
            ].map((item, i) => (
              <div key={i} className="between" style={{ padding: '12px 14px', border: '1px solid var(--line)', borderRadius: 10 }}>
                <div className="row">
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--bg-2)', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 14 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{item.label}</div>
                    <div className="mono" style={{ fontSize: 10.5, color: 'var(--muted)' }}>{item.sub}</div>
                  </div>
                </div>
                <span className={`tag ${item.statusClass}`}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Side column */}
      <div className="col">
        {/* Summary card */}
        <div className="card">
          <div className="card-title">Resumen del paciente</div>
          <div className="card-sub">Vista que recibirá el profesional con consentimiento</div>
          <dl className="kv" style={{ rowGap: 8 }}>
            <dt>Edad</dt><dd>33 años</dd>
            <dt>IMC</dt><dd>22.4 kg/m²</dd>
            <dt>Última consulta</dt><dd>14 abr 2026</dd>
            <dt>Total consultas</dt><dd>7</dd>
            <dt>Plan de cobertura</dt><dd>Particular</dd>
            <dt>Tipo de sangre</dt><dd>O+</dd>
          </dl>
          <div className="divider" />
          <div className="field-label" style={{ marginBottom: 8 }}>Etiquetas semánticas IA</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span className="chip accent">sueño</span>
            <span className="chip accent">cardio</span>
            <span className="chip accent">prevención</span>
          </div>
          <div className="mono" style={{ fontSize: 10.5, color: 'var(--muted)', marginTop: 12 }}>
            ↳ alimenta el vector de perfil para el módulo de matching
          </div>
        </div>

        {/* Reviews */}
        <div className="card">
          <div className="card-title" style={{ fontSize: 16 }}>Reseñas emitidas</div>
          <div className="card-sub">RF-05 · Tras cada consulta completada</div>
          {[
            { n: 'Dra. Astrid Velarde', s: 'Cardiología', r: 5, q: 'Muy clara explicando el plan.' },
            { n: 'Psic. Renzo Aliaga',  s: 'Salud mental', r: 5, q: 'Empático y puntual.' },
            { n: 'Enf. Lucía Manrique', s: 'Triaje',       r: 4, q: 'Demora en la primera llamada.' },
          ].map((rev, i) => (
            <div key={i} style={{ padding: '10px 0', borderBottom: i < 2 ? '1px dashed var(--line)' : 'none' }}>
              <div className="between">
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{rev.n}</div>
                  <div className="mono" style={{ fontSize: 10.5, color: 'var(--muted)' }}>{rev.s}</div>
                </div>
                <div style={{ color: 'var(--accent)', display: 'flex', gap: 2 }}>
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Ico.Star key={j} width="11" height="11" style={{ opacity: j < rev.r ? 1 : 0.18 }} />
                  ))}
                </div>
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 4 }}>&ldquo;{rev.q}&rdquo;</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────── ProProfile ─────────── */
function ProProfile() {
  const days  = ['L','M','M','J','V','S','D'];
  const dSt   = ['on','on','partial','on','on','partial','off'];
  const slots = ['07:00','08:00','09:00','10:00','11:00','12:00','14:00','15:00','16:00','17:00','18:00','19:00'];
  const sSt   = ['off','on','on','on','off','off','on','on','on','on','off','off'];

  return (
    <div className="split-2">
      {/* Main column */}
      <div className="col">
        <div className="card">
          <div className="between" style={{ marginBottom: 16 }}>
            <div className="row" style={{ gap: 14 }}>
              <Avatar initials="AV" size={56} />
              <div>
                <div className="card-title" style={{ margin: 0 }}>Dra. Astrid Velarde Cárdenas</div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 3 }}>
                  CMP 64 821 · 9 años de experiencia · Atención particular + EPS
                </div>
              </div>
            </div>
            <span className="tag mint">
              <span className="pulse-dot" style={{ width: 6, height: 6 }} />
              Disponible hoy
            </span>
          </div>

          <div className="divider" style={{ margin: '0 0 16px' }} />

          <div className="profile-grid">
            <div className="field">
              <label className="field-label">Especialidad principal</label>
              <select defaultValue="cardio"><option value="cardio">Cardiología clínica</option><option value="mi">Medicina interna</option></select>
            </div>
            <div className="field">
              <label className="field-label">Subespecialidades</label>
              <input type="text" defaultValue="Hipertensión · Cardiometabólico"/>
            </div>
            <div className="field">
              <label className="field-label">Tarifa por sesión (PEN)</label>
              <input type="text" defaultValue="S/ 95.00"/>
            </div>
            <div className="field">
              <label className="field-label">N° de colegiatura</label>
              <input type="text" defaultValue="CMP 64 821" readOnly style={{ background: 'var(--bg-2)' }}/>
            </div>
          </div>

          <div className="divider" />

          <div style={{ marginBottom: 12 }}>
            <div className="field-label" style={{ marginBottom: 8 }}>Modalidades de atención</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span className="chip on">Videoconsulta</span>
              <span className="chip">Presencial</span>
              <span className="chip on">Async (chat)</span>
            </div>
          </div>

          <div className="field">
            <label className="field-label">Bio profesional <span className="hint">vectorizada para matching semántico</span></label>
            <textarea rows="3" defaultValue="Especialista en cardiología preventiva con enfoque en pacientes adultos jóvenes con hipertensión incipiente. Atención cálida y orientada a estilo de vida."/>
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 18, justifyContent: 'flex-end' }}>
            <button className="btn">Cancelar</button>
            <button className="btn primary">Guardar cambios</button>
          </div>
        </div>

        {/* Availability */}
        <div className="card">
          <div className="card-title">Disponibilidad horaria</div>
          <div className="card-sub">RF-03 · Define cuándo apareces en los resultados de matching</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 24, marginTop: 8 }}>
            <div>
              <div className="field-label" style={{ marginBottom: 8 }}>Días de atención</div>
              <div className="day-grid">
                {days.map((d, i) => <div key={i} className={`day-cell ${dSt[i]}`}>{d}</div>)}
              </div>
              <div className="mono" style={{ fontSize: 10.5, color: 'var(--muted)', marginTop: 10, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <span>■ completo</span>
                <span style={{ color: 'var(--accent-ink)' }}>■ parcial</span>
                <span style={{ opacity: 0.45 }}>■ libre</span>
              </div>
            </div>
            <div>
              <div className="field-label" style={{ marginBottom: 8 }}>Bloques · Jueves 28 may</div>
              <div className="slot-grid">
                {slots.map((s, i) => <div key={i} className={`slot-cell ${sSt[i]}`}>{s}</div>)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Side column */}
      <div className="col">
        {/* Rating */}
        <div className="card">
          <div className="card-title">Calificación pública</div>
          <div className="row" style={{ alignItems: 'baseline', gap: 12, marginTop: 8, marginBottom: 14 }}>
            <div style={{ fontFamily: 'var(--display)', fontSize: 54, lineHeight: 1, color: 'var(--accent)' }}>4.8</div>
            <div>
              <div style={{ color: 'var(--accent)', display: 'flex', gap: 2, marginBottom: 4 }}>
                {Array.from({ length: 5 }).map((_, j) => <Ico.Star key={j} width="13" height="13" />)}
              </div>
              <div className="mono" style={{ fontSize: 10.5, color: 'var(--muted)' }}>184 reseñas · 96% recomienda</div>
            </div>
          </div>
          <div className="divider" />
          <RatingBars metrics={[
            { l: 'Claridad',    v: 0.96 },
            { l: 'Puntualidad', v: 0.91 },
            { l: 'Empatía',     v: 0.94 },
            { l: 'Conocimiento',v: 0.98 },
          ]} />
        </div>

        {/* Upcoming sessions */}
        <div className="card">
          <div className="card-title" style={{ fontSize: 16 }}>Próximas sesiones</div>
          <div className="card-sub">Agenda de hoy y la semana</div>
          {[
            { t: 'Hoy · 16:00', p: 'M. Quispe',  s: 'seguimiento', tag: '' },
            { t: 'Hoy · 17:30', p: 'C. Ortiz',   s: 'primera vez', tag: 'accent' },
            { t: 'Vie · 09:00', p: 'L. Andrade',  s: 'seguimiento', tag: '' },
          ].map((ses, i) => (
            <div key={i} className="between" style={{ padding: '10px 0', borderBottom: i < 2 ? '1px dashed var(--line)' : 'none' }}>
              <div>
                <div className="mono" style={{ fontSize: 10.5, color: 'var(--muted)', letterSpacing: '0.04em' }}>{ses.t.toUpperCase()}</div>
                <div style={{ fontSize: 13, fontWeight: 500, marginTop: 2 }}>{ses.p}</div>
              </div>
              <div className="row" style={{ gap: 8 }}>
                <span className={`tag ${ses.tag}`}>{ses.s}</span>
                <button className="btn sm ghost"><Ico.Video width="13" height="13"/></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────── Users list (admin view) ─────────── */
const SAMPLE_USERS = [
  { id:1, name:'María F. Quispe',     role:'Paciente',    spec:'—',               status:'Activo',  lastActive:'Hoy' },
  { id:2, name:'Dra. Astrid Velarde', role:'Profesional', spec:'Cardiología',     status:'Activo',  lastActive:'Hoy' },
  { id:3, name:'Carlos Ortiz',        role:'Paciente',    spec:'—',               status:'Activo',  lastActive:'Hace 2h' },
  { id:4, name:'Psic. Renzo Aliaga',  role:'Profesional', spec:'Salud mental',    status:'Activo',  lastActive:'Ayer' },
  { id:5, name:'Lucía Andrade',       role:'Paciente',    spec:'—',               status:'Inactivo',lastActive:'Jun 2' },
  { id:6, name:'Enf. Lucía Manrique', role:'Profesional', spec:'Triaje / Enf.',   status:'Pendiente',lastActive:'Jun 1' },
];

function UsersList({ filter, search, onSelect }) {
  const visible = SAMPLE_USERS.filter(u => {
    if (filter === 'patients' && u.role !== 'Paciente')     return false;
    if (filter === 'pros'     && u.role !== 'Profesional')  return false;
    if (search && !u.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const statusColor = (s) => ({ 'Activo': 'mint', 'Pendiente': 'amber', 'Inactivo': '' }[s] ?? '');
  const initials = (name) => name.split(' ').filter(Boolean).slice(0,2).map(w => w[0]).join('').toUpperCase().replace('DR','AV').replace('PS','RA').replace('EN','LM');

  return (
    <div className="users-list">
      {visible.length === 0 && (
        <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--muted)', fontFamily: 'var(--mono)', fontSize: 12 }}>
          Sin resultados para esa búsqueda
        </div>
      )}
      {visible.map(u => (
        <div key={u.id} className="user-row" onClick={() => onSelect(u)}>
          <Avatar initials={initials(u.name)} size={40} />
          <div>
            <div className="name">{u.name}</div>
            <div className="meta">{u.role} {u.spec !== '—' ? `· ${u.spec}` : ''}</div>
          </div>
          <span className={`tag ${statusColor(u.status)}`}>{u.status}</span>
          <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'right' }}>
            <div>Último acceso</div>
            <div style={{ color: 'var(--ink-3)', marginTop: 1 }}>{u.lastActive}</div>
          </div>
          <div className="actions">
            <button className="btn sm ghost" title="Ver perfil"><Ico.Eye width="13" height="13"/></button>
            <button className="btn sm ghost" title="Más acciones"><Ico.MoreH width="13" height="13"/></button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─────────── UsersPage ─────────── */
export default function UsersPage({ role }) {
  const [tab,    setTab]    = useState('all');       // all | patients | pros
  const [search, setSearch] = useState('');
  const [viewMode, setView] = useState('profile');   // list | profile
  const [selected, setSelected] = useState(null);

  const activeTab = role === 'patient' ? 'patient' : 'pro';

  return (
    <div>
      {/* Module header */}
      <div className="tag-row">
        <span className="tag accent">Módulo 01</span>
        <span className="tag">RF-01 · RF-02 · RF-03 · RF-04 · RF-05</span>
        <span className="tag lavender">Amazon Cognito · OAuth 2.0</span>
      </div>
      <div className="module-head">
        <div>
          <h1>Gestión de <em>identidad</em><br/>y perfiles clínicos.</h1>
          <p className="sub">Registro diferenciado para pacientes y profesionales, autenticación federada, y perfiles tipados que alimentan el algoritmo de emparejamiento.</p>
        </div>
        <div className="module-head-right">
          <button className="btn">
            <Ico.Refresh width="14" height="14"/> Sincronizar
          </button>
          <button className="btn primary lg">
            <Ico.Plus width="14" height="14"/> Nuevo usuario
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="stat-grid">
        {[
          { k: 'Pacientes registrados',    v: '2,418', d: '↑ 12.4% últimos 30d' },
          { k: 'Profesionales activos',    v: '186',   d: '+ 8 esta semana' },
          { k: 'Especialidades cubiertas', v: '14',    d: 'de 18 objetivo', cls: 'neutral' },
          { k: 'Reseña promedio',          v: <>4.7<span style={{fontSize:18,color:'var(--ink-3)'}}>/ 5</span></>, d: '+0.2 este trimestre' },
        ].map((s, i) => (
          <div key={i} className="stat-tile">
            <div className="k">{s.k}</div>
            <div className="v">{s.v}</div>
            <div className={`d ${s.cls ?? ''}`}>{s.d}</div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="users-toolbar">
        {/* Filter tabs */}
        <div className="filter-tabs">
          {[['all','Todos'],['patients','Pacientes'],['pros','Profesionales']].map(([k,l]) => (
            <button key={k} className={`filter-tab ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>

        {/* Search */}
        <div className="search-bar">
          <Ico.Search width="14" height="14" style={{ flexShrink: 0 }}/>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nombre, especialidad…"/>
        </div>

        <div className="spacer"/>

        {/* View toggle */}
        <div style={{ display: 'flex', gap: 2 }}>
          {[['list', <Ico.Filter width="13" height="13"/>], ['profile', <Ico.Users width="13" height="13"/>]].map(([mode, icon]) => (
            <button key={mode} className={`btn sm ${viewMode === mode ? 'primary' : ''}`} onClick={() => setView(mode)}>
              {icon}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {viewMode === 'list' ? (
        <UsersList filter={tab} search={search} onSelect={u => { setSelected(u); setView('profile'); }}/>
      ) : (
        role === 'patient' ? <PatientProfile/> : <ProProfile/>
      )}
    </div>
  );
}
