import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Ico from '../../assets/icons.jsx';

/* ─── Scripted conversation ──────────────────────────────────── */
const CONVO = [
  { from: 'ai', text: 'Hola María, soy Synap, el asistente clínico de SynapCare. Cuéntame qué te trae hoy, en tus propias palabras. No emitiré diagnósticos — solo te orientaré al profesional indicado.' },
  { from: 'user', text: 'Hace 3 semanas duermo muy mal. Me cuesta conciliar, me despierto a las 4am y ya no vuelvo a dormir. Estoy ansiosa con el trabajo y a veces siento taquicardia al despertar.' },
  { from: 'ai', text: 'Gracias por compartirlo. Para orientarte mejor: ¿la taquicardia ocurre solo al despertar o también durante el día? ¿Y hubo algún cambio reciente en tu rutina, estrés laboral, o medicación?', thinking: ['retrieve(insomnio crónico, ansiedad, palpitaciones)', '8 documentos · GPC MINSA, NICE NG215', 'score semántico 0.82'] },
  { from: 'user', text: 'Durante el día también, sobre todo antes de reuniones. Comencé un nuevo cargo hace mes y medio. No tomo medicación.' },
  { from: 'ai', text: 'Entiendo. Una última pregunta: en una escala del 1 al 10, ¿qué tan difícil te resulta funcionar en tu día a día por esto?' },
  { from: 'user', text: 'Diría 7. Me cuesta concentrarme y estoy irritable.' },
];

const ANALYSIS = {
  primary:   'Psicología clínica',
  secondary: 'Medicina general',
  reason:    'El patrón descrito sugiere ansiedad situacional con afectación del sueño. Recomendamos comenzar con evaluación psicológica; un control médico general puede descartar causas físicas de las palpitaciones.',
  flags: [
    { l: 'Insomnio de mantenimiento', d: 'Síntoma persistente >2 sem' },
    { l: 'Ansiedad ocupacional',      d: 'Detonante laboral identificado' },
    { l: 'Palpitaciones diurnas',     d: 'Evaluar físicamente · prioridad media' },
  ],
};

/* ─── Analysis result card ───────────────────────────────────── */
function AnalysisCard({ onNavigate }) {
  return (
    <div className="analysis-card">
      <div style={{ position: 'relative' }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--lavender-ink)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
          Resumen del análisis · sin diagnóstico
        </div>
        <div style={{ fontFamily: 'var(--display)', fontSize: 22, lineHeight: 1.2, marginBottom: 8 }}>
          Te sugerimos comenzar con un<br/>
          <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>{ANALYSIS.primary}</em>.
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-3)', lineHeight: 1.55, maxWidth: '56ch' }}>
          {ANALYSIS.reason}
        </div>

        <div className="analysis-flags">
          {ANALYSIS.flags.map((f, i) => (
            <div key={i} className="analysis-flag">
              <div className="fl">{f.l}</div>
              <div className="fd">{f.d}</div>
            </div>
          ))}
        </div>

        <div className="between" style={{ marginTop: 16 }}>
          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            <span className="tag mint">Sin urgencia detectada</span>
            <span className="tag">Especialidad alterna: {ANALYSIS.secondary}</span>
          </div>
          <button className="btn accent" onClick={onNavigate}>
            Ver profesionales <Ico.Arrow className="arrow" width="13" height="13"/>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Chat component ─────────────────────────────────────────── */
function Chat({ step, typing, showResult, onSend, input, setInput, onNavigate }) {
  const threadRef = useRef(null);
  const visible   = CONVO.slice(0, step);

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [step, typing, showResult]);

  return (
    <div className="chat-card">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-ai">
          <div className="ai-avatar"><Ico.Sparkle width="15" height="15"/></div>
          <div>
            <div className="ai-name">Synap · Asistente clínico</div>
            <div className="ai-desc">LangChain · RAG · Claude Haiku · no diagnóstica</div>
          </div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <span className="tag mint"><span className="pulse-dot" style={{ width: 6, height: 6 }}/> En línea</span>
          <button className="btn sm ghost" title="Nueva sesión" onClick={() => window.location.reload()}>
            <Ico.Refresh width="13" height="13"/>
          </button>
        </div>
      </div>

      {/* Thread */}
      <div className="chat-thread" ref={threadRef}>
        {visible.map((m, i) => (
          <div key={i} className={`bubble ${m.from}`}>
            {m.from === 'ai' && <span className="who">Synap · Asistente</span>}
            {m.text}
            {m.thinking && (
              <div className="bubble-thinking">
                {m.thinking.map((t, j) => <div key={j} style={{ padding: '1px 0' }}>↳ {t}</div>)}
              </div>
            )}
          </div>
        ))}

        {typing && (
          <div className="bubble ai">
            <span className="who">Synap · pensando</span>
            <span className="typing"><span/><span/><span/></span>
          </div>
        )}

        {showResult && <AnalysisCard onNavigate={onNavigate}/>}
      </div>

      {/* Input */}
      <form className="chat-input-bar" onSubmit={onSend}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={
            showResult
              ? 'Análisis completo — navega a emparejamiento'
              : step < CONVO.length
              ? 'Escribe tu respuesta… (o presiona Enter para continuar la demo)'
              : 'Conversación lista para análisis — presiona Enviar'
          }
          disabled={showResult}
        />
        <button type="submit" className="btn primary" style={{ padding: '8px 14px' }} disabled={showResult}>
          <Ico.Send width="13" height="13"/> Enviar
        </button>
      </form>
    </div>
  );
}

/* ─── RAG side panel ─────────────────────────────────────────── */
function RagPanel({ showResult }) {
  return (
    <div className="rag-side">
      {/* Pipeline */}
      <div className="rag-card">
        <div className="rag-card-label">Pipeline RAG</div>
        <div className="rag-card-title">Detrás del modelo</div>
        {[
          { s: 'done',   l: 'Embeddings de entrada',  d: 'titan-embed-text-v2 · 1024-d' },
          { s: 'done',   l: 'Búsqueda vectorial',     d: 'OpenSearch · top-k=8' },
          { s: showResult ? 'done' : 'active', l: 'Síntesis con contexto', d: 'Claude Haiku · temp 0.2' },
          { s: showResult ? 'done' : '',       l: 'Mapeo a especialidad',  d: 'clasificador semántico' },
          { s: showResult ? 'done' : '',       l: 'Validación guardrails', d: 'no-diagnóstico filter' },
        ].map((step, i) => (
          <div key={i} className={`rag-step ${step.s}`}>
            <div className="rn">{i + 1}</div>
            <div>
              <div className="rl">{step.l}</div>
              <div className="rd">{step.d}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Sources */}
      <div className="rag-card">
        <div className="rag-card-label" style={{ color: 'var(--muted)', marginBottom: 8 }}>Fuentes recuperadas</div>
        {[
          { t: 'GPC Insomnio · MINSA 2023',        s: '0.87' },
          { t: 'NICE NG215 · Generalized anxiety',  s: '0.81' },
          { t: 'GPC Cardiología · INCOR 2022',      s: '0.74' },
          { t: 'Protocolo triaje SynapCare v3',      s: '0.69' },
        ].map((d, i) => (
          <div key={i} className="between" style={{ padding: '7px 0', borderBottom: i < 3 ? '1px dashed var(--line)' : 'none' }}>
            <div style={{ fontSize: 12, fontWeight: 500 }}>{d.t}</div>
            <div className="mono" style={{ fontSize: 10.5, color: 'var(--muted)' }}>{d.s}</div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="rag-card" style={{ background: 'var(--bg-2)', border: 0 }}>
        <div className="mono" style={{ fontSize: 10.5, letterSpacing: '0.03em', color: 'var(--muted)', lineHeight: 1.6 }}>
          ⓘ Synap no diagnostica. Sus salidas se filtran por guardrails que prohíben recomendar tratamientos, medicación o juicios clínicos. Solo orienta hacia el profesional adecuado.
        </div>
      </div>

      {/* Session info */}
      <div className="rag-card">
        <div className="rag-card-label" style={{ color: 'var(--muted)', marginBottom: 8 }}>Sesión actual</div>
        <div className="kv" style={{ fontSize: 12.5 }}>
          <dt>Paciente</dt><dd>María F. Quispe</dd>
          <dt>Inicio</dt><dd>Hoy 10:24</dd>
          <dt>Mensajes</dt><dd>6 / 10 máx.</dd>
          <dt>Modelo</dt><dd>Claude Haiku</dd>
        </div>
      </div>
    </div>
  );
}

/* ─── SymptomsPage ───────────────────────────────────────────── */
export default function SymptomsPage() {
  const navigate    = useNavigate();
  const [step,      setStep]      = useState(2);
  const [typing,    setTyping]    = useState(false);
  const [showResult,setShowResult]= useState(false);
  const [input,     setInput]     = useState('');

  const advance = () => {
    if (step >= CONVO.length) {
      setTyping(true);
      setTimeout(() => { setTyping(false); setShowResult(true); }, 1200);
      return;
    }
    setTyping(true);
    setTimeout(() => { setTyping(false); setStep(s => s + 1); }, 850);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (showResult) return;
    advance();
    setInput('');
  };

  return (
    <div>
      <div className="tag-row">
        <span className="tag accent">Módulo 02</span>
        <span className="tag">RF-06 · RF-07 · RF-08</span>
        <span className="tag lavender">
          <Ico.Sparkle width="10" height="10" style={{ verticalAlign: -1, marginRight: 3 }}/>
          LangChain · RAG
        </span>
        <span className="tag">Bedrock Claude Haiku</span>
      </div>

      <div className="module-head">
        <div>
          <h1>Cuéntale a <em>Synap</em><br/>qué te está pasando.</h1>
          <p className="sub">Análisis de síntomas en lenguaje natural. Sin diagnósticos, solo orientación hacia la especialidad correcta — alimentada por guías clínicas peruanas y NICE.</p>
        </div>
        <div className="module-head-right">
          <button className="btn" onClick={() => { setStep(2); setShowResult(false); setInput(''); }}>
            <Ico.Refresh width="14" height="14"/> Nueva consulta
          </button>
        </div>
      </div>

      <div className="symptoms-layout">
        <Chat
          step={step}
          typing={typing}
          showResult={showResult}
          onSend={handleSend}
          input={input}
          setInput={setInput}
          onNavigate={() => navigate('/app/matching')}
        />
        <RagPanel showResult={showResult}/>
      </div>
    </div>
  );
}
