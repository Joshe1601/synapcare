import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Ico from '../../assets/icons.jsx';

const PROFESSIONALS = [
  {
    id: 1,
    name: 'Dra. Astrid Velarde',
    specialty: 'Psicología clínica',
    sub: 'Ansiedad · Trauma · TCC',
    score: 94,
    rating: 4.9,
    sessions: 312,
    response: '< 2h',
    price: 90,
    modality: 'virtual',
    avatar: 'AV',
    verified: true,
    cmp: 'CPsP 18 432',
    why: [
      { primary: true, text: 'Alta compatibilidad semántica con tu perfil de ansiedad ocupacional (score 0.91)' },
      { primary: false, text: 'Especializada en TCC para insomnio y ansiedad situacional' },
      { primary: false, text: 'Disponibilidad inmediata esta semana' },
      { primary: false, text: '98% de satisfacción en casos similares al tuyo' },
    ],
    slots: {
      'Lun 16': ['09:00', '11:00', '16:00'],
      'Mar 17': ['10:00', '15:00'],
      'Mié 18': ['09:00', '13:00', '17:00'],
      'Jue 19': ['08:00', '12:00'],
    },
  },
  {
    id: 2,
    name: 'Psic. Marco Sullca',
    specialty: 'Psicología organizacional',
    sub: 'Burnout · Estrés laboral',
    score: 87,
    rating: 4.7,
    sessions: 198,
    response: '< 4h',
    price: 70,
    modality: 'ambos',
    avatar: 'MS',
    verified: true,
    cmp: 'CPsP 22 107',
    why: [
      { primary: true, text: 'Especialización en estrés por cambio de rol laboral, coincide con tu detonante' },
      { primary: false, text: 'Enfoque organizacional — ideal para contextos de alta presión' },
      { primary: false, text: 'Precio accesible con sesiones presenciales disponibles en Lima' },
    ],
    slots: {
      'Lun 16': ['14:00', '16:00'],
      'Mié 18': ['10:00', '15:00'],
      'Vie 20': ['09:00', '11:00', '13:00'],
    },
  },
  {
    id: 3,
    name: 'Dr. Carlos Méndez',
    specialty: 'Medicina general',
    sub: 'Internista · Cardiología básica',
    score: 76,
    rating: 4.6,
    sessions: 520,
    response: '< 6h',
    price: 60,
    modality: 'virtual',
    avatar: 'CM',
    verified: false,
    cmp: 'CMP 48 321',
    why: [
      { primary: true, text: 'Descarta causas orgánicas de las palpitaciones diurnas reportadas' },
      { primary: false, text: 'Especialidad complementaria — manejo integral con psicología' },
    ],
    slots: {
      'Mar 17': ['09:00', '11:00', '14:00'],
      'Jue 19': ['10:00', '16:00'],
    },
  },
];

const SPECIALTIES = ['Psicología', 'Medicina general', 'Psiquiatría', 'Neurología'];

/* ─── Score ring ─────────────────────────────────────────────── */
function ScoreRing({ score, size = 64 }) {
  const r    = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const fill = (score / 100) * circ;
  const color = score >= 90 ? 'var(--mint)' : score >= 80 ? 'var(--lavender)' : 'var(--amber)';
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--bg-2)" strokeWidth="5"/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="5"
          strokeLinecap="round"
          className="score-ring-fill"
          style={{ '--ring-fill': fill, '--ring-circ': circ }}/>
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'var(--display)', fontSize: size === 64 ? 18 : 16, lineHeight: 1 }}>{score}</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 7.5, color: 'var(--muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 1 }}>match</div>
      </div>
    </div>
  );
}

/* ─── Professional card ──────────────────────────────────────── */
function ProCard({ pro, selected, onSelect, className }) {
  return (
    <div className={`match-card ${selected ? 'selected' : ''} ${className || ''}`} onClick={() => onSelect(pro)}>
      <div className="match-card-top">
        <ScoreRing score={pro.score} size={64}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="between">
            <div>
              <div style={{ fontWeight: 600, fontSize: 14.5 }}>{pro.name}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 1 }}>{pro.specialty}</div>
            </div>
            {pro.verified && <span className="tag mint">Verificado</span>}
          </div>
          <div style={{ display: 'flex', gap: 14, marginTop: 8, fontSize: 12, color: 'var(--ink-3)', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--amber-ink)', display: 'flex', alignItems: 'center', gap: 3 }}>
              <Ico.Star width="11" height="11" style={{ color: 'var(--amber)' }}/> {pro.rating}
            </span>
            <span>{pro.sessions} sesiones</span>
            <span>Resp. {pro.response}</span>
            <span style={{ fontWeight: 600, color: 'var(--ink)' }}>S/ {pro.price}/ses.</span>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
        <span className="tag">{pro.sub}</span>
        <span className={`tag ${pro.modality === 'virtual' ? 'lavender' : pro.modality === 'ambos' ? 'mint' : ''}`}>
          {pro.modality === 'virtual' ? 'Virtual' : pro.modality === 'ambos' ? 'Virtual + Presencial' : 'Presencial'}
        </span>
      </div>
      <div className="between" style={{ marginTop: 12 }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{pro.cmp}</div>
        <button className="btn sm accent" onClick={e => { e.stopPropagation(); onSelect(pro); }}>
          Agendar <Ico.Arrow className="arrow" width="11" height="11"/>
        </button>
      </div>
    </div>
  );
}

/* ─── Detail / schedule panel ────────────────────────────────── */
function DetailPanel({ pro }) {
  const [selectedDay,  setSelectedDay]  = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [confirmed,    setConfirmed]    = useState(false);

  if (!pro) return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 420, gap: 14, color: 'var(--muted)', textAlign: 'center' }}>
      <Ico.Match width="40" height="40"/>
      <div style={{ fontSize: 13, maxWidth: '24ch', lineHeight: 1.55 }}>Selecciona un profesional para ver el detalle y agendar tu cita</div>
    </div>
  );

  if (confirmed) return (
    <div className="card anim-scale" style={{ textAlign: 'center', padding: 36 }}>
      <div style={{ width: 68, height: 68, borderRadius: '50%', background: 'var(--mint-soft)', color: 'var(--mint)', display: 'grid', placeItems: 'center', margin: '0 auto 18px' }}>
        <Ico.Check width="28" height="28"/>
      </div>
      <div style={{ fontFamily: 'var(--display)', fontSize: 26, lineHeight: 1.1, marginBottom: 8 }}>
        Cita <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>agendada</em>
      </div>
      <div style={{ fontSize: 13, color: 'var(--ink-3)', marginBottom: 20, lineHeight: 1.55 }}>
        {pro.name}<br/>{selectedDay} · {selectedSlot}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span className="tag mint" style={{ justifyContent: 'center' }}>Recibirás un recordatorio 24h antes</span>
        <button className="btn sm" style={{ justifyContent: 'center' }} onClick={() => { setConfirmed(false); setSelectedDay(null); setSelectedSlot(null); }}>
          Ver otra disponibilidad
        </button>
      </div>
    </div>
  );

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header */}
      <div className="between">
        <div className="row" style={{ gap: 10 }}>
          <div className="avatar" style={{ width: 42, height: 42, fontSize: 17 }}>{pro.avatar}</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{pro.name}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{pro.specialty}</div>
          </div>
        </div>
        <ScoreRing score={pro.score} size={52}/>
      </div>
      <div className="divider" style={{ margin: 0 }}/>

      {/* Why */}
      <div>
        <div className="rag-card-label" style={{ marginBottom: 10 }}>¿Por qué te lo recomendamos?</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {pro.why.map((w, i) => (
            <div key={i} style={{ display: 'flex', gap: 9, alignItems: 'flex-start', fontSize: 12.5, lineHeight: 1.5 }}>
              <div style={{ width: 18, height: 18, borderRadius: '50%', background: w.primary ? 'var(--lavender-soft)' : 'var(--mint-soft)', display: 'grid', placeItems: 'center', flexShrink: 0, marginTop: 1 }}>
                {w.primary
                  ? <Ico.Sparkle width="9" height="9" style={{ color: 'var(--lavender-ink)' }}/>
                  : <Ico.Check   width="9" height="9" style={{ color: 'var(--mint-ink)' }}/>}
              </div>
              <span>{w.text}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="divider" style={{ margin: 0 }}/>

      {/* Schedule */}
      <div>
        <div className="rag-card-label" style={{ marginBottom: 12 }}>Disponibilidad esta semana</div>
        {Object.entries(pro.slots).map(([day, slots]) => (
          <div key={day} style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 10.5, fontFamily: 'var(--mono)', color: 'var(--ink-3)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>{day}</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {slots.map(slot => (
                <button key={slot}
                  className={`slot-cell ${selectedDay === day && selectedSlot === slot ? 'on' : ''}`}
                  style={{ padding: '5px 11px', fontSize: 12 }}
                  onClick={() => { setSelectedDay(day); setSelectedSlot(slot); }}>
                  {slot}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        className="btn accent lg"
        disabled={!selectedSlot}
        onClick={() => setConfirmed(true)}
        style={{ width: '100%', justifyContent: 'center' }}>
        Confirmar cita <Ico.Check width="14" height="14"/>
      </button>
    </div>
  );
}

/* ─── MatchingPage ───────────────────────────────────────────── */
export default function MatchingPage() {
  const navigate    = useNavigate();
  const [selected,  setSelected]  = useState(null);
  const [specs,     setSpecs]     = useState([]);
  const [modality,  setModality]  = useState('');

  return (
    <div>
      <div className="tag-row">
        <span className="tag accent">Módulo 03</span>
        <span className="tag">RF-09 · RF-10 · RF-11</span>
        <span className="tag lavender">
          <Ico.Match width="10" height="10" style={{ verticalAlign: -1, marginRight: 3 }}/>
          IA · Semántica
        </span>
        <span className="tag">Bedrock · OpenSearch</span>
      </div>

      <div className="module-head">
        <div>
          <h1>Encuentra al <em>especialista</em><br/>ideal para ti.</h1>
          <p className="sub">Synap analizó tu perfil clínico y encontró estos 3 profesionales. El score refleja compatibilidad semántica entre tus síntomas y la especialización del profesional.</p>
        </div>
        <div className="module-head-right">
          <button className="btn" onClick={() => navigate('/app/symptoms')}>
            <Ico.Back width="14" height="14"/> Ver análisis
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 22 }}>
        {[
          { k: 'Profesionales encontrados', v: '3',   d: 'De 48 en la base' },
          { k: 'Score promedio',            v: '86%', d: 'Compatibilidad semántica' },
          { k: 'Tiempo de respuesta',       v: '< 4h', d: 'Promedio de los 3 matches' },
        ].map((st, i) => (
          <div key={i} className="stat-tile">
            <div className="k">{st.k}</div>
            <div className="v">{st.v}</div>
            <div className="d">{st.d}</div>
          </div>
        ))}
      </div>

      <div className="matching-layout">
        {/* Filters */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }} className="anim-fade-up d1">
          <div className="card">
            <div className="rag-card-label" style={{ marginBottom: 10 }}>Especialidad</div>
            {SPECIALTIES.map(sp => (
              <label key={sp} className={`check ${specs.includes(sp) ? 'checked' : ''}`}
                style={{ padding: '6px 0', cursor: 'pointer' }}
                onClick={() => setSpecs(prev => prev.includes(sp) ? prev.filter(x => x !== sp) : [...prev, sp])}>
                <div className={`box ${specs.includes(sp) ? 'checked' : ''}`}>
                  {specs.includes(sp) && <Ico.Check width="11" height="11"/>}
                </div>
                <span style={{ fontSize: 13 }}>{sp}</span>
              </label>
            ))}
          </div>

          <div className="card">
            <div className="rag-card-label" style={{ marginBottom: 10 }}>Modalidad</div>
            {['Todos', 'Virtual', 'Presencial', 'Ambos'].map(m => (
              <button key={m}
                className={`filter-tab ${modality === m || (m === 'Todos' && !modality) ? 'active' : ''}`}
                style={{ display: 'block', width: '100%', textAlign: 'left', marginBottom: 3 }}
                onClick={() => setModality(m === 'Todos' ? '' : m)}>
                {m}
              </button>
            ))}
          </div>

          <div className="card">
            <div className="rag-card-label" style={{ marginBottom: 8 }}>Precio / sesión</div>
            <div style={{ fontSize: 13.5, color: 'var(--ink)', fontWeight: 600 }}>Hasta S/ 120</div>
            <input type="range" min="40" max="200" defaultValue="120"
              style={{ width: '100%', marginTop: 10, accentColor: 'var(--accent)' }}/>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, fontFamily: 'var(--mono)', color: 'var(--muted)', marginTop: 4 }}>
              <span>S/ 40</span><span>S/ 200</span>
            </div>
          </div>
        </div>

        {/* Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {PROFESSIONALS.map((pro, idx) => (
            <ProCard key={pro.id} pro={pro} selected={selected?.id === pro.id} onSelect={setSelected}
              className={`anim-fade-up d${idx + 2}`}/>
          ))}
        </div>

        {/* Detail panel — key triggers slide-in whenever selection changes */}
        <div key={selected?.id ?? 'empty'} className="anim-slide-r" style={{ position: 'sticky', top: 0 }}>
          <DetailPanel pro={selected}/>
        </div>
      </div>
    </div>
  );
}
