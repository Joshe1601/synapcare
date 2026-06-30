import { useState } from 'react';
import * as Ico from '../../assets/icons.jsx';

const POLICY_SECTIONS = [
  {
    title: 'Datos personales recopilados',
    rf: 'Art. 5 Ley N° 29733',
    body: 'SynapCare recopila nombre completo, DNI, correo electrónico, número de teléfono y fecha de nacimiento para crear y gestionar tu cuenta. Estos datos se almacenan cifrados en servidores ubicados en Perú (AWS Lima Region) bajo los estándares AES-256 y nunca se venden a terceros.',
  },
  {
    title: 'Datos clínicos y sensibles',
    rf: 'Art. 15 Ley N° 29733',
    body: 'La información de síntomas, historial de consultas, notas clínicas, signos vitales y consentimientos son datos sensibles de salud. Se procesan únicamente con tu consentimiento explícito, son accesibles solo para ti y el profesional que te atiende, y nunca se comparten sin autorización.',
  },
  {
    title: 'Compartición con terceros',
    rf: 'Art. 12 Ley N° 29733',
    body: 'No compartimos tu información salvo con: (a) el profesional de salud que te atiende directamente, (b) autoridades sanitarias cuando la ley lo exige, (c) Anthropic para el procesamiento de síntomas con IA (bajo contrato de confidencialidad y sin almacenamiento permanente), (d) AWS como proveedor de infraestructura.',
  },
  {
    title: 'Retención y eliminación',
    rf: 'Art. 39 Ley N° 26842',
    body: 'Tus datos clínicos se conservan por un mínimo de 5 años según la Ley General de Salud. Puedes solicitar la portabilidad o eliminación de datos no sujetos a retención obligatoria en cualquier momento. Las solicitudes se atienden en un plazo máximo de 20 días hábiles.',
  },
  {
    title: 'Cookies y telemetría',
    rf: 'RFC interno TEC-04',
    body: 'Usamos cookies técnicas estrictamente necesarias para el funcionamiento de la sesión. No utilizamos cookies de rastreo publicitario. La telemetría de videoconsulta (bitrate, latencia) se procesa en memoria y no se almacena de forma persistente.',
  },
];

const CONSENTS_INIT = [
  { id: 'c1', l: 'Tratamiento de datos personales', d: 'Necesario para operar la cuenta', signed: true,  date: '30 abr 2026', required: true  },
  { id: 'c2', l: 'Análisis de síntomas con IA',     d: 'Procesamiento por Synap (Claude Haiku)', signed: true,  date: '30 abr 2026', required: false },
  { id: 'c3', l: 'Videoconsulta grabada',            d: 'Grabación para calidad y auditoría', signed: true,  date: '15 may 2026', required: false },
  { id: 'c4', l: 'Comunicaciones de salud',          d: 'Recordatorios y alertas clínicas', signed: true,  date: '30 abr 2026', required: false },
  { id: 'c5', l: 'Investigación anónima',            d: 'Datos anonimizados para tesis y métricas', signed: false, date: '—',          required: false },
];

const DATA_RIGHTS = [
  { Icon: Ico.Download, l: 'Solicitar mis datos',  d: 'Descarga tu historial en JSON/PDF', bg: 'var(--lavender-soft)' },
  { Icon: Ico.Doc,      l: 'Rectificar datos',     d: 'Corregir información incorrecta',   bg: 'var(--mint-soft)'     },
  { Icon: Ico.Refresh,  l: 'Portabilidad',         d: 'Exportar historial en HL7/FHIR',   bg: 'var(--amber-soft)'    },
  { Icon: Ico.LogOut,   l: 'Eliminar cuenta',      d: 'Borrar datos sin retención legal',  bg: 'var(--accent-soft)'   },
];

export default function PrivacyPage() {
  const [open,     setOpen]     = useState(null);
  const [consents, setConsents] = useState(CONSENTS_INIT);

  const toggleConsent = (id) =>
    setConsents(prev => prev.map(c => c.id === id && !c.required ? { ...c, signed: !c.signed } : c));

  return (
    <div>
      <div className="tag-row">
        <span className="tag accent">Privacidad</span>
        <span className="tag">Ley N° 29733 · LPDP</span>
        <span className="tag lavender">
          <Ico.Shield width="10" height="10" style={{ verticalAlign: -1, marginRight: 3 }}/>
          Datos seguros
        </span>
        <span className="tag">AES-256 · AWS Lima</span>
      </div>

      <div className="module-head">
        <div>
          <h1>Tu privacidad<br/><em>importa</em>.</h1>
          <p className="sub">Revisa cómo usamos tus datos, gestiona tus consentimientos y ejerce tus derechos ARCO bajo la Ley de Protección de Datos Personales (Ley N° 29733) del Perú.</p>
        </div>
      </div>

      <div className="split-2" style={{ gridTemplateColumns: '1fr 360px' }}>
        {/* Left: policy + data rights */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Policy accordion */}
          <div className="card">
            <div className="between" style={{ marginBottom: 6 }}>
              <div className="card-title">Política de privacidad</div>
              <span className="tag">v2.1 · 1 jun 2026</span>
            </div>
            <div className="card-sub" style={{ marginBottom: 16 }}>Resumen de cómo SynapCare recopila, usa y protege tu información.</div>

            {POLICY_SECTIONS.map((s, i) => (
              <div key={i}>
                <button className="between" style={{ width: '100%', padding: '12px 0', textAlign: 'left', borderBottom: '1px solid var(--line)' }}
                  onClick={() => setOpen(open === i ? null : i)}>
                  <div className="row" style={{ gap: 10 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--bg-2)', display: 'grid', placeItems: 'center', color: 'var(--ink-3)', flexShrink: 0 }}>
                      <Ico.Shield width="13" height="13"/>
                    </div>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600 }}>{s.title}</div>
                      <div style={{ fontFamily: 'var(--mono)', fontSize: 9.5, color: 'var(--muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 1 }}>{s.rf}</div>
                    </div>
                  </div>
                  <Ico.ChevronDown width="14" height="14" style={{ color: 'var(--muted)', transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s', flexShrink: 0 }}/>
                </button>
                <div style={{
                  maxHeight: open === i ? '480px' : '0',
                  opacity:   open === i ? 1 : 0,
                  overflow: 'hidden',
                  transition: 'max-height 0.36s cubic-bezier(0.16,1,0.3,1), opacity 0.22s ease',
                  borderBottom: open === i ? '1px solid var(--line)' : 'none',
                }}>
                  <div style={{ padding: '12px 0 14px 40px', fontSize: 13, lineHeight: 1.68, color: 'var(--ink-3)' }}>
                    {s.body}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Data rights */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: 4 }}>Ejercer mis derechos ARCO</div>
            <div className="card-sub">Acceso · Rectificación · Cancelación · Oposición. Plazo de respuesta: 20 días hábiles.</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {DATA_RIGHTS.map(({ Icon, l, d, bg }, i) => (
                <button key={i} style={{ background: bg, border: '1px solid transparent', borderRadius: 'var(--radius)', padding: '14px 16px', textAlign: 'left', cursor: 'pointer', transition: 'filter 0.12s' }}
                  onMouseEnter={e => e.currentTarget.style.filter = 'brightness(0.96)'}
                  onMouseLeave={e => e.currentTarget.style.filter = ''}>
                  <Icon width="18" height="18" style={{ color: 'var(--ink-2)', marginBottom: 10, display: 'block' }}/>
                  <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 3 }}>{l}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', lineHeight: 1.45 }}>{d}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: consent management */}
        <div style={{ position: 'sticky', top: 0 }}>
          <div className="card">
            <div className="card-title" style={{ marginBottom: 4 }}>Gestión de consentimientos</div>
            <div className="card-sub">Puedes revocar consentimientos no obligatorios en cualquier momento.</div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {consents.map((c, i) => (
                <div key={c.id} className="between" style={{ padding: '13px 0', borderBottom: i < consents.length - 1 ? '1px solid var(--line)' : 'none', gap: 10 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 500, lineHeight: 1.3 }}>{c.l}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>{c.d}</div>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: 9.5, color: 'var(--muted)', marginTop: 3, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                      {c.signed ? `Firmado ${c.date}` : 'No otorgado'}{c.required ? ' · Obligatorio' : ''}
                    </div>
                  </div>
                  {/* Toggle switch */}
                  <button onClick={() => toggleConsent(c.id)}
                    style={{ width: 44, height: 24, borderRadius: 99, border: 0, background: c.signed ? 'var(--mint)' : 'var(--bg-3)', transition: 'background 0.18s', position: 'relative', flexShrink: 0, cursor: c.required ? 'not-allowed' : 'pointer', opacity: c.required ? 0.55 : 1 }}
                    disabled={c.required}>
                    <div style={{ position: 'absolute', top: 3, width: 18, height: 18, borderRadius: '50%', background: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.22)', transition: 'left 0.18s', left: c.signed ? 23 : 3 }}/>
                  </button>
                </div>
              ))}
            </div>

            <div className="info-box" style={{ marginTop: 16 }}>
              <Ico.Shield width="14" height="14" style={{ color: 'var(--muted)', flexShrink: 0, marginTop: 1 }}/>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)', lineHeight: 1.55 }}>
                Los consentimientos marcados como <strong>obligatorios</strong> son necesarios para operar la plataforma. Revocarlos requiere eliminar la cuenta.
              </div>
            </div>
          </div>

          {/* Contact DPO */}
          <div className="card" style={{ marginTop: 14 }}>
            <div className="rag-card-label" style={{ marginBottom: 8 }}>Contacto · Oficial de Protección de Datos</div>
            <div className="kv" style={{ fontSize: 12.5 }}>
              <dt>Correo</dt>    <dd>privacidad@synapcare.pe</dd>
              <dt>Teléfono</dt>  <dd>(01) 234-5678</dd>
              <dt>Horario</dt>   <dd>Lun–Vie 9–18h</dd>
              <dt>Referencia</dt><dd className="mono" style={{ fontSize: 11 }}>Ley 29733 · DS 003-2013-JUS</dd>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
