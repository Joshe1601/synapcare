import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Ico from '../../assets/icons.jsx';

const CHAT_MSGS_INIT = [
  { from: 'pro',     text: 'Buenos días María, ya estoy lista para comenzar.' },
  { from: 'patient', text: 'Hola doctora, gracias. ¿Me escucha bien?' },
  { from: 'pro',     text: 'Perfectamente. ¿Cómo ha estado esta semana?' },
];

const NOTES_INIT = '— Paciente refiere mejoría parcial en calidad del sueño.\n— Sigue reportando taquicardia al despertar, menos frecuente.\n— Plan: mantener técnicas de higiene del sueño; próxima sesión en 2 semanas.';

/* ─── Pre-call waiting room ──────────────────────────────────── */
function PreCall({ onStart }) {
  return (
    <div style={{ maxWidth: 620, margin: '0 auto' }}>
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="between" style={{ marginBottom: 14 }}>
          <div>
            <div className="card-title">Sala de espera</div>
            <div className="card-sub">Sesión 04 · Dra. Astrid Velarde · Psicología clínica</div>
          </div>
          <span className="tag mint">
            <span className="pulse-dot" style={{ width: 6, height: 6 }}/> Profesional lista
          </span>
        </div>
        <div className="kv" style={{ fontSize: 13.5 }}>
          <dt>Fecha</dt>       <dd>Hoy, 10:00 — 10:50 (50 min)</dd>
          <dt>Modalidad</dt>   <dd>Videoconsulta · cifrada E2E</dd>
          <dt>Motivo</dt>      <dd>Seguimiento ansiedad ocupacional</dd>
          <dt>ID sesión</dt>   <dd className="mono" style={{ fontSize: 11 }}>SC-2026-06-12-0042</dd>
        </div>
      </div>

      {/* Self-preview placeholder */}
      <div style={{ height: 260, background: 'var(--ink)', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 40%, oklch(28% 0.04 260), oklch(12% 0.02 260))' }}/>
        <div style={{ position: 'relative', textAlign: 'center', color: 'oklch(76% 0.015 260)' }}>
          <div style={{ width: 68, height: 68, borderRadius: '50%', background: 'oklch(28% 0.025 260)', border: '1.5px solid oklch(38% 0.025 260)', display: 'grid', placeItems: 'center', margin: '0 auto 10px', fontFamily: 'var(--display)', fontSize: 28 }}>MF</div>
          <div style={{ fontSize: 13.5, fontWeight: 500 }}>Tu previsualización</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, marginTop: 4, opacity: 0.6, letterSpacing: '0.04em' }}>CÁMARA ACTIVADA</div>
        </div>
        <div style={{ position: 'absolute', top: 12, right: 12 }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 10, padding: '4px 10px', borderRadius: 99, background: 'rgba(0,0,0,0.45)', color: 'white', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)', letterSpacing: '0.04em' }}>HD · 1080p</span>
        </div>
      </div>

      {/* System checks */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="rag-card-label" style={{ marginBottom: 12 }}>Verificación del sistema</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            { l: 'Cámara',     ok: true },
            { l: 'Micrófono',  ok: true },
            { l: 'Altavoces',  ok: true },
            { l: 'Conexión',   ok: true, d: '28 Mbps' },
          ].map((c, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', background: 'var(--mint-soft)', borderRadius: 9 }}>
              <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--mint)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <Ico.Check width="11" height="11" style={{ color: 'white' }}/>
              </div>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 500 }}>{c.l}</div>
                {c.d && <div style={{ fontSize: 10.5, color: 'var(--mint-ink)', fontFamily: 'var(--mono)' }}>{c.d}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="btn accent lg" style={{ width: '100%', justifyContent: 'center' }} onClick={onStart}>
        <Ico.Video width="16" height="16"/> Iniciar videoconsulta
      </button>
    </div>
  );
}

/* ─── In-call view ───────────────────────────────────────────── */
function InCall({ onEnd }) {
  const navigate     = useNavigate();
  const [mic, setMic]       = useState(true);
  const [cam, setCam]       = useState(true);
  const [tab, setTab]       = useState('notas');
  const [notes, setNotes]   = useState(NOTES_INIT);
  const [chatInput, setChatInput] = useState('');
  const [msgs, setMsgs]     = useState(CHAT_MSGS_INIT);

  const sendMsg = () => {
    if (!chatInput.trim()) return;
    setMsgs(m => [...m, { from: 'patient', text: chatInput }]);
    setChatInput('');
  };

  return (
    <div className="video-shell">
      {/* Main video */}
      <div className="video-main">
        <div className="video-remote">
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 38%, oklch(26% 0.05 260), oklch(10% 0.02 260))' }}/>
          <div style={{ position: 'relative', textAlign: 'center', color: 'oklch(76% 0.015 260)' }}>
            <div style={{ width: 88, height: 88, borderRadius: '50%', background: 'oklch(28% 0.025 260)', border: '2px solid oklch(38% 0.025 260)', display: 'grid', placeItems: 'center', margin: '0 auto 12px', fontFamily: 'var(--display)', fontSize: 34 }}>AV</div>
            <div style={{ fontSize: 16, fontWeight: 500 }}>Dra. Astrid Velarde</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 11, marginTop: 4, opacity: 0.6, letterSpacing: '0.04em' }}>PSICOLOGÍA CLÍNICA · CPsP 18 432</div>
          </div>
          {/* Timer overlay */}
          <div style={{ position: 'absolute', top: 14, left: 14 }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 11, padding: '4px 10px', borderRadius: 99, background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', gap: 6, letterSpacing: '0.04em' }}>
              <span style={{ width: 6, height: 6, background: '#ff4444', borderRadius: '50%', display: 'inline-block' }}/>
              14:23
            </span>
          </div>
          <div style={{ position: 'absolute', top: 14, right: 14 }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 10, padding: '4px 10px', borderRadius: 99, background: 'rgba(0,0,0,0.5)', color: 'rgba(255,255,255,0.75)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)', letterSpacing: '0.04em' }}>
              E2E CIFRADO
            </span>
          </div>
        </div>

        {/* PIP self view */}
        <div className="video-pip">
          <div style={{ position: 'absolute', inset: 0, background: 'oklch(22% 0.02 260)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'oklch(32% 0.025 260)', display: 'grid', placeItems: 'center', fontFamily: 'var(--display)', fontSize: 15, color: 'oklch(76% 0.015 260)' }}>MF</div>
          </div>
          <div style={{ position: 'absolute', bottom: 5, left: 7, fontFamily: 'var(--mono)', fontSize: 9, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.04em' }}>TÚ</div>
        </div>

        {/* Controls */}
        <div className="video-controls">
          <button className={`vc-btn ${!mic ? 'off' : ''}`} onClick={() => setMic(m => !m)} title={mic ? 'Silenciar' : 'Activar micrófono'}>
            <Ico.Mic width="17" height="17"/>
          </button>
          <button className={`vc-btn ${!cam ? 'off' : ''}`} onClick={() => setCam(c => !c)} title={cam ? 'Apagar cámara' : 'Activar cámara'}>
            <Ico.Video width="17" height="17"/>
          </button>
          <button className="vc-btn" title="Compartir pantalla">
            <Ico.Screen width="17" height="17"/>
          </button>
          <div style={{ width: 1, height: 28, background: 'rgba(255,255,255,0.14)', margin: '0 4px' }}/>
          <button className="vc-btn end" onClick={onEnd} title="Finalizar consulta">
            <Ico.Phone width="17" height="17" style={{ transform: 'rotate(135deg)' }}/>
          </button>
        </div>
      </div>

      {/* Side panel */}
      <div className="video-side">
        <div className="filter-tabs" style={{ marginBottom: 14, flexShrink: 0 }}>
          {[['notas', 'Notas'], ['chat', 'Chat'], ['info', 'Info']].map(([id, label]) => (
            <button key={id} className={`filter-tab ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)} style={{ flex: 1, textAlign: 'center' }}>{label}</button>
          ))}
        </div>

        {tab === 'notas' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9.5, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Notas clínicas · sesión actual</div>
            <textarea value={notes} onChange={e => setNotes(e.target.value)}
              style={{ flex: 1, minHeight: 260, border: '1px solid var(--line)', borderRadius: 10, padding: '10px 12px', fontSize: 13, lineHeight: 1.6, background: 'var(--bg)', resize: 'none', outline: 'none', fontFamily: 'inherit', color: 'var(--ink)' }}
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn sm" style={{ flex: 1, justifyContent: 'center' }}>Borrador</button>
              <button className="btn sm primary" style={{ flex: 1, justifyContent: 'center' }}>Finalizar</button>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)', textAlign: 'center' }}>Auto-guardado hace 1 min</div>
          </div>
        )}

        {tab === 'chat' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto' }}>
              {msgs.map((m, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: m.from === 'patient' ? 'flex-end' : 'flex-start' }}>
                  <div style={{ maxWidth: '82%', padding: '8px 12px', borderRadius: 12, fontSize: 13, lineHeight: 1.5, background: m.from === 'patient' ? 'var(--ink)' : 'var(--bg-2)', color: m.from === 'patient' ? 'var(--card)' : 'var(--ink)', border: m.from === 'pro' ? '1px solid var(--line)' : 0, borderBottomRightRadius: m.from === 'patient' ? 3 : 12, borderBottomLeftRadius: m.from === 'pro' ? 3 : 12 }}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, borderTop: '1px solid var(--line)', paddingTop: 10, flexShrink: 0 }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)}
                placeholder="Mensaje…"
                style={{ flex: 1, border: '1px solid var(--line)', borderRadius: 8, padding: '7px 10px', fontSize: 13, outline: 'none', background: 'var(--bg)' }}
                onKeyDown={e => { if (e.key === 'Enter') sendMsg(); }}/>
              <button className="btn sm primary" onClick={sendMsg}><Ico.Send width="12" height="12"/></button>
            </div>
          </div>
        )}

        {tab === 'info' && (
          <div style={{ flex: 1, overflowY: 'auto' }}>
            <div className="rag-card-label" style={{ marginBottom: 10 }}>Paciente</div>
            <div className="kv" style={{ fontSize: 12.5, marginBottom: 18 }}>
              <dt>Nombre</dt>  <dd>María F. Quispe</dd>
              <dt>DNI</dt>     <dd>42 830 191</dd>
              <dt>Edad</dt>    <dd>34 años</dd>
              <dt>Seguro</dt>  <dd>Rimac Seguros</dd>
            </div>
            <div className="rag-card-label" style={{ marginBottom: 10 }}>Telemetría WebRTC</div>
            <div className="kv" style={{ fontSize: 12, fontFamily: 'var(--mono)' }}>
              <dt>Bitrate</dt>       <dd style={{ color: 'var(--mint-ink)' }}>1.2 Mbps</dd>
              <dt>Latencia</dt>      <dd style={{ color: 'var(--mint-ink)' }}>38 ms</dd>
              <dt>Paq. perdidos</dt> <dd style={{ color: 'var(--mint-ink)' }}>0.1%</dd>
              <dt>Resolución</dt>    <dd>1280×720</dd>
              <dt>Codec</dt>         <dd>VP9 / Opus</dd>
            </div>
            <div style={{ marginTop: 16 }}>
              <button className="btn sm" style={{ width: '100%', justifyContent: 'center' }} onClick={() => navigate('/app/history')}>
                Ver historial <Ico.Arrow className="arrow" width="11" height="11"/>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── VideoPage ──────────────────────────────────────────────── */
export default function VideoPage() {
  const navigate       = useNavigate();
  const [state, setState] = useState('pre');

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

      {state === 'pre' && (
        <>
          <div className="module-head">
            <div>
              <h1>Videoconsulta <em>segura</em><br/>y en tiempo real.</h1>
              <p className="sub">Comunicación cifrada punto a punto con bitrate adaptativo. Notas clínicas integradas, chat de sesión y telemetría WebRTC en tiempo real.</p>
            </div>
            <div className="module-head-right">
              <button className="btn" onClick={() => navigate('/app/video')}>
                <Ico.Back width="14" height="14"/> Mis sesiones
              </button>
            </div>
          </div>
          <PreCall onStart={() => setState('call')}/>
        </>
      )}

      {state === 'call' && <InCall onEnd={() => setState('post')}/>}

      {state === 'post' && (
        <div style={{ maxWidth: 540, margin: '60px auto', textAlign: 'center' }}>
          <div style={{ width: 76, height: 76, borderRadius: '50%', background: 'var(--mint-soft)', color: 'var(--mint)', display: 'grid', placeItems: 'center', margin: '0 auto 22px' }}>
            <Ico.Check width="32" height="32"/>
          </div>
          <div style={{ fontFamily: 'var(--display)', fontSize: 34, lineHeight: 1.05, marginBottom: 12 }}>
            Consulta <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>finalizada</em>
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--ink-3)', marginBottom: 28, lineHeight: 1.6, maxWidth: '44ch', margin: '0 auto 28px' }}>
            La sesión fue guardada en tu historial clínico. Las notas de la profesional estarán disponibles en 24h.
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button className="btn" onClick={() => navigate('/app/video')}>
              <Ico.Back width="13" height="13"/> Mis sesiones
            </button>
            <button className="btn primary" onClick={() => navigate('/app/history')}>
              Ver en historial <Ico.Arrow className="arrow" width="13" height="13"/>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
