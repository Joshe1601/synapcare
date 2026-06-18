import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Ico from '../../assets/icons.jsx';

/* ── Brand pane (left) ─────────────────────────────────────── */
function BrandPane({ phase }) {
  const copy = {
    login:   { h: ['Bienvenido', 'de ', 'vuelta.'],    p: 'Continúa con tu cuenta para acceder a tu historial, agendar consultas o atender a tus pacientes.' },
    role:    { h: ['Empieza por', 'contarnos ', 'quién eres.'], p: 'La plataforma se adapta a tu rol. Si eres paciente, te conectamos con el profesional indicado.' },
    patient: { h: ['Tu salud,', 'al ', 'alcance.'],    p: 'Crea tu cuenta en menos de 2 minutos. Synap te orientará a la especialidad correcta desde el primer ingreso.' },
    pro:     { h: ['Atiende', 'desde ', 'donde estés.'], p: 'Validamos tu colegiatura con SUSALUD y te asignamos pacientes cuyo perfil clínico calza con tu especialidad.' },
    success: { h: ['Listo.', 'Cuenta ', 'creada.'],     p: 'Ya puedes empezar a usar SynapCare. Te enviamos un correo de confirmación con los próximos pasos.' },
  }[phase] ?? { h: ['SynapCare'], p: '' };

  return (
    <div className="auth-brand">
      {/* decorative art */}
      <svg className="auth-brand-art" viewBox="0 0 560 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="rg1" cx="78%" cy="18%" r="55%">
            <stop offset="0%"   stopColor="oklch(60% 0.12 25 / 0.28)"/>
            <stop offset="100%" stopColor="transparent"/>
          </radialGradient>
        </defs>
        <rect width="560" height="800" fill="url(#rg1)"/>
        <g stroke="oklch(85% 0.02 80 / 0.07)" strokeWidth="1" fill="none">
          {Array.from({length: 16}).map((_, i) => <circle key={i} cx="480" cy="110" r={35 + i * 22}/>)}
          {Array.from({length: 12}).map((_, i) => <circle key={100+i} cx="70" cy="700" r={28 + i * 24}/>)}
        </g>
        <g stroke="oklch(85% 0.02 80 / 0.09)" strokeWidth="0.6" fill="none">
          <path d="M 0 480 Q 200 400 400 480 T 800 480"/>
          <path d="M 0 530 Q 200 450 400 530 T 800 530"/>
          <path d="M 0 580 Q 200 500 400 580 T 800 580"/>
        </g>
      </svg>

      <div className="auth-brand-top">
        <span style={{color: 'var(--accent)'}}><Ico.Mark/></span>
        <div>
          <div className="auth-brand-name">Synap<em>Care</em></div>
          <div className="auth-brand-sub">Telesalud · Perú</div>
        </div>
      </div>

      <div className="auth-brand-hero">
        <h1>
          {copy.h[0]}<br/>
          {copy.h[1]}<em>{copy.h[2]}</em>
        </h1>
        <p>{copy.p}</p>

        <div className="auth-feature-list">
          {[
            { icon: <Ico.AI width="14" height="14"/>, l: 'Emparejamiento por IA', d: 'Algoritmo semántico que conecta síntomas con la especialidad correcta.' },
            { icon: <Ico.Video width="14" height="14"/>, l: 'Videoconsulta WebRTC', d: 'Baja latencia, cifrado punto a punto, bitrate adaptativo según red.' },
            { icon: <Ico.Lock width="14" height="14"/>, l: 'Datos cifrados y consentidos', d: 'TLS 1.3 en tránsito, KMS en reposo. Tú decides qué se comparte.' },
          ].map((f, i) => (
            <div key={i} className="auth-feature">
              <div className="glyph">{f.icon}</div>
              <div><div className="fl">{f.l}</div><div className="fd">{f.d}</div></div>
            </div>
          ))}
        </div>
      </div>

      <div className="auth-brand-footer">
        <span>v0.4.2 · prototipo tesis</span>
      </div>
    </div>
  );
}

/* ── Stepper ───────────────────────────────────────────────── */
function Stepper({ steps, current }) {
  return (
    <div className="stepper">
      {steps.map((s, i) => {
        const cls = i < current ? 'done' : i === current ? 'active' : '';
        return (
          <span key={i} style={{display:'contents'}}>
            <div className={`step ${cls}`}>
              <div className="num">{i < current ? <Ico.Check width="10" height="10"/> : String(i+1).padStart(2,'0')}</div>
              {(i === current || i === current-1 || i === current+1) && <span className="sl">{s}</span>}
            </div>
            {i < steps.length - 1 && <div className="step-line"/>}
          </span>
        );
      })}
    </div>
  );
}

/* ── LOGIN ─────────────────────────────────────────────────── */
function Login({ goRegister, goApp }) {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  const [remember, setRemember] = useState(true);

  return (
    <>
      <div className="auth-form-top">
        <span className="crumb">Acceso · <b>Iniciar sesión</b></span>
        <span className="link">¿Sin cuenta? <b style={{cursor:'pointer'}} onClick={goRegister}>Regístrate</b></span>
      </div>
      <div className="auth-form-body">
        <div className="auth-form-container">
          <div className="auth-eyebrow"><b>SynapCare</b> · Acceso seguro</div>
          <h1 className="auth-form-title">Inicia <em>sesión</em></h1>
          <p className="auth-form-sub">Accede con tu cuenta para continuar. Tu sesión se mantiene cifrada con Amazon Cognito + TLS 1.3.</p>

          <div className="oauth-row">
            <button className="oauth">
              <span className="glyph" style={{background:'linear-gradient(135deg,#4285F4,#34A853,#FBBC05,#EA4335)',WebkitBackgroundClip:'text',backgroundClip:'text',color:'transparent',fontSize:17,fontWeight:700}}>G</span>
              Continuar con Google
            </button>
            <button className="oauth">
              <span className="glyph" style={{color:'#0078D4',fontSize:17}}>⊞</span>
              Continuar con Microsoft
            </button>
          </div>

          <div className="divider-or">o con tu correo</div>

          <div className="field" style={{marginBottom:14}}>
            <label className="field-label">Correo electrónico</label>
            <input type="email" defaultValue="mf.quispe@correo.pe" placeholder="tu@correo.com"/>
          </div>
          <div className="field" style={{marginBottom:10}}>
            <label className="field-label">
              Contraseña
              <span style={{color:'var(--accent)',fontSize:12,fontWeight:500,cursor:'pointer'}}>¿Olvidaste?</span>
            </label>
            <div className="pw-field">
              <input
                style={{paddingRight:44, width:'100%', padding:'10px 44px 10px 13px',
                  border:'1px solid var(--line)',borderRadius:10,background:'var(--card)',
                  fontSize:13.5,outline:'none'}}
                type={show ? 'text' : 'password'}
                value={pw}
                onChange={e => setPw(e.target.value)}
                placeholder="••••••••"
              />
              <button className="pw-toggle" type="button" onClick={() => setShow(v => !v)}>
                {show ? <Ico.EyeOff width="15" height="15"/> : <Ico.Eye width="15" height="15"/>}
              </button>
            </div>
          </div>

          <label className={`check ${remember ? 'checked' : ''}`} onClick={() => setRemember(v => !v)} style={{marginBottom:16}}>
            <span className="box">{remember && <Ico.Check width="11" height="11"/>}</span>
            <span>Recordar mi sesión en este dispositivo</span>
          </label>

          <button className="btn primary" style={{width:'100%',padding:'13px 18px',fontSize:14.5}} onClick={goApp}>
            Iniciar sesión <Ico.Arrow className="arrow" width="15" height="15"/>
          </button>

          <div className="info-box" style={{marginTop:20}}>
            <Ico.Lock width="14" height="14" style={{color:'var(--mint-ink)',marginTop:2,flexShrink:0}}/>
            <div style={{fontSize:12,color:'var(--ink-3)',lineHeight:1.5}}>
              SynapCare nunca compartirá tu información clínica sin tu consentimiento explícito.{' '}
              <a href="#" style={{color:'var(--ink)',textDecoration:'underline',textUnderlineOffset:2}}>Política de privacidad</a>.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── ROLE SELECT ───────────────────────────────────────────── */
function RoleSelect({ onPick, goLogin }) {
  const [hovered, setHovered] = useState(null);
  return (
    <>
      <div className="auth-form-top">
        <span className="crumb">Crear cuenta · <b>Selecciona tu rol</b></span>
        <span className="link">¿Ya tienes cuenta? <b style={{cursor:'pointer'}} onClick={goLogin}>Inicia sesión</b></span>
      </div>
      <div className="auth-form-body">
        <div className="auth-form-container">
          <div className="auth-eyebrow">Paso <b>1 de 1</b> · Tipo de cuenta</div>
          <h1 className="auth-form-title">¿Cómo usarás <em>SynapCare</em>?</h1>
          <p className="auth-form-sub">Tu rol determina los datos que te pediremos y la experiencia que verás. Podemos cambiarlo después si es necesario.</p>

          <div className="role-cards">
            {[
              { k:'patient', icon:<Ico.Patient width="22" height="22"/>, h:'Soy paciente',
                p:'Busco orientación clínica, agendar consultas con profesionales acreditados o llevar registro de mi salud.',
                meta:['~2 min','4 campos'] },
              { k:'pro', icon:<Ico.Pro width="22" height="22"/>, h:'Soy profesional de salud',
                p:'Médico, psicólogo, enfermero u otra especialidad. Quiero atender pacientes vía telesalud.',
                meta:['~5 min','5 pasos','verificación'] },
            ].map(r => (
              <button key={r.k}
                className={`role-card ${hovered === r.k ? 'selected' : ''}`}
                onMouseEnter={() => setHovered(r.k)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => onPick(r.k)}
              >
                <div className="badge">{r.icon}</div>
                <h3>{r.h}</h3>
                <p>{r.p}</p>
                <div className="meta">{r.meta.map((m,i) => <span key={i}>{m}</span>)}</div>
              </button>
            ))}
          </div>

          <div className="info-box" style={{marginTop:32}}>
            <div style={{width:36,height:36,borderRadius:8,background:'var(--lavender-soft)',color:'var(--lavender-ink)',display:'grid',placeItems:'center',flexShrink:0}}>
              <Ico.AI width="15" height="15"/>
            </div>
            <div>
              <div style={{fontSize:13.5,fontWeight:500}}>¿Eres parte de una institución?</div>
              <div style={{fontSize:12.5,color:'var(--ink-3)',marginTop:3,lineHeight:1.45}}>
                Si trabajas para un hospital, EPS o aseguradora, contáctanos para activar el registro institucional con SSO.{' '}
                <a href="#" style={{color:'var(--accent)'}}>Solicitar acceso →</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── PATIENT REGISTER ──────────────────────────────────────── */
function PatientRegister({ back, done }) {
  const STEPS = ['Cuenta', 'Datos personales', 'Salud', 'Verificación'];
  const [step, setStep] = useState(0);
  const [conditions, setConditions] = useState(['Hipertensión leve']);
  const [pw, setPw] = useState('Hola2025!');
  const [terms, setTerms] = useState(false);
  const strength = Math.min(4, Math.floor(pw.length / 3));

  const next = () => step < STEPS.length - 1 ? setStep(s => s+1) : done();
  const prev = () => step > 0 ? setStep(s => s-1) : back();

  return (
    <>
      <div className="auth-form-top">
        <span className="crumb">Crear cuenta · Paciente · <b>{STEPS[step]}</b></span>
        <span style={{fontSize:13,color:'var(--ink-3)'}}>Paso <b style={{color:'var(--ink)'}}>{step+1}</b> de {STEPS.length}</span>
      </div>
      <div className="auth-form-body">
        <div className="auth-form-container">
          <Stepper steps={STEPS} current={step}/>

          {step === 0 && (
            <>
              <h1 className="auth-form-title">Crea tu <em>cuenta</em></h1>
              <p className="auth-form-sub">Empieza con tu correo. También puedes continuar con Google.</p>
              <button className="oauth" style={{marginBottom:14}}>
                <span className="glyph" style={{fontSize:17,fontWeight:700,color:'#4285F4'}}>G</span>
                Continuar con Google
              </button>
              <div className="divider-or">o con tu correo</div>
              <div className="field" style={{marginBottom:14}}>
                <label className="field-label">Correo electrónico</label>
                <input type="email" defaultValue="mf.quispe@correo.pe"/>
              </div>
              <div className="field">
                <label className="field-label">Crea una contraseña <span className="hint">mín. 8 caracteres</span></label>
                <input type="password" value={pw} onChange={e => setPw(e.target.value)}/>
                <div className="strength">
                  {[1,2,3,4].map(n => <span key={n} className={strength >= n ? `s${n}` : ''}/>)}
                </div>
                <div className="field-help ok">Contraseña {strength >= 3 ? 'segura' : 'débil'} · {strength}/4</div>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h1 className="auth-form-title">Cuéntanos sobre <em>ti</em></h1>
              <p className="auth-form-sub">Estos datos viajan cifrados y solo se comparten con los profesionales que tú autorices.</p>
              <div className="row" style={{gap:12,marginBottom:0}}>
                <div className="field" style={{flex:1}}><label className="field-label">Nombres</label><input type="text" defaultValue="María Fernanda"/></div>
                <div className="field" style={{flex:1}}><label className="field-label">Apellidos</label><input type="text" defaultValue="Quispe Ramos"/></div>
              </div>
              <div className="row" style={{gap:12,marginTop:12}}>
                <div className="field" style={{flex:1}}><label className="field-label">DNI</label><input type="text" defaultValue="46287119"/></div>
                <div className="field" style={{flex:1}}><label className="field-label">Fecha de nacimiento</label><input type="date" defaultValue="1992-04-18"/></div>
              </div>
              <div className="row" style={{gap:12,marginTop:12}}>
                <div className="field" style={{flex:1}}>
                  <label className="field-label">Sexo biológico</label>
                  <select defaultValue="F"><option value="F">Femenino</option><option value="M">Masculino</option><option value="O">Otro / prefiero no decir</option></select>
                </div>
                <div className="field" style={{flex:1}}>
                  <label className="field-label">Ciudad</label>
                  <select defaultValue="lima"><option value="lima">Lima Metropolitana</option><option value="arequipa">Arequipa</option><option value="cusco">Cusco</option></select>
                </div>
              </div>
              <div className="field with-pre" style={{marginTop:12}}>
                <label className="field-label">Teléfono móvil</label>
                <span className="pre">+51</span>
                <input type="text" defaultValue="987 654 412"/>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="auth-form-title">Tu información <em>clínica</em> base</h1>
              <p className="auth-form-sub">Opcional — ayuda al algoritmo a sugerirte profesionales adecuados desde el primer ingreso.</p>
              <div className="field">
                <label className="field-label">Condiciones de salud previas</label>
                <div style={{display:'flex',flexWrap:'wrap',gap:6,marginTop:4}}>
                  {conditions.map((c,i) => (
                    <span key={i} className="chip on">
                      {c}
                      <span style={{opacity:.5,marginLeft:4,cursor:'pointer'}} onClick={() => setConditions(cs => cs.filter((_,j)=>j!==i))}>×</span>
                    </span>
                  ))}
                  {['Diabetes','Asma','Ansiedad','Insomnio'].filter(s => !conditions.includes(s)).map(s => (
                    <span key={s} className="chip" onClick={() => setConditions(cs => [...cs, s])}>
                      <Ico.Plus width="10" height="10"/> {s}
                    </span>
                  ))}
                </div>
                <div className="field-help">Puedes agregar más después desde tu perfil.</div>
              </div>
              <div className="field" style={{marginTop:14}}>
                <label className="field-label">Alergias conocidas</label>
                <textarea defaultValue="Ibuprofeno (intolerancia gástrica)" placeholder="Medicamentos, alimentos u otras…"/>
              </div>
              <div className="row" style={{gap:12,marginTop:12}}>
                <div className="field" style={{flex:1}}><label className="field-label">Tipo de sangre</label>
                  <select defaultValue=""><option value="">No lo sé</option><option>O+</option><option>O−</option><option>A+</option><option>A−</option><option>B+</option><option>B−</option><option>AB+</option><option>AB−</option></select>
                </div>
                <div className="field" style={{flex:1}}><label className="field-label">Estatura · cm</label><input type="text" defaultValue="162"/></div>
                <div className="field" style={{flex:1}}><label className="field-label">Peso · kg</label><input type="text" defaultValue="58"/></div>
              </div>
              <div className="info-box lavender" style={{marginTop:14}}>
                <Ico.AI width="14" height="14" style={{color:'var(--lavender-ink)',marginTop:2,flexShrink:0}}/>
                <div style={{fontSize:12.5,color:'var(--lavender-ink)',lineHeight:1.5}}>
                  Estos datos alimentan el vector de perfil que usa la IA para sugerirte profesionales. Nunca se comparten con terceros.
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h1 className="auth-form-title">Verifica tu <em>correo</em></h1>
              <p className="auth-form-sub">Enviamos un código de 6 dígitos a <b style={{color:'var(--ink)'}}>mf.quispe@correo.pe</b>.</p>
              <div className="otp">
                {[4,8,2,9,'',''].map((d,i) => <input key={i} type="text" maxLength="1" defaultValue={d}/>)}
              </div>
              <div style={{textAlign:'center',fontSize:12.5,color:'var(--ink-3)',marginBottom:18}}>
                ¿No lo recibiste? <a href="#" style={{color:'var(--accent)',textDecoration:'underline',textUnderlineOffset:2}}>Reenviar en 0:42</a>
              </div>
              <div style={{padding:16,background:'var(--bg-2)',borderRadius:12,marginBottom:14}}>
                <div className="auth-eyebrow" style={{marginBottom:8}}>Resumen</div>
                <div className="kv" style={{fontSize:13.5}}>
                  <dt>Nombre</dt><dd>María Fernanda Quispe Ramos</dd>
                  <dt>DNI</dt><dd>46 287 119</dd>
                  <dt>Correo</dt><dd>mf.quispe@correo.pe</dd>
                  <dt>Condiciones</dt><dd>{conditions.join(', ') || '—'}</dd>
                </div>
              </div>
              <label className={`check ${terms ? 'checked' : ''}`} onClick={() => setTerms(v => !v)}>
                <span className="box">{terms && <Ico.Check width="11" height="11"/>}</span>
                <span>He leído y acepto los <a href="#">Términos de servicio</a> y la <a href="#">Política de privacidad de datos de salud</a>.</span>
              </label>
            </>
          )}

          <div className="wizard-foot">
            <button className="btn" onClick={prev}><Ico.Back width="14" height="14"/> {step === 0 ? 'Cambiar rol' : 'Atrás'}</button>
            <span className="mono" style={{fontSize:11,color:'var(--muted)'}}>{step+1} / {STEPS.length}</span>
            <button className="btn accent" onClick={next} disabled={step === STEPS.length-1 && !terms}>
              {step === STEPS.length-1 ? 'Crear cuenta' : 'Continuar'} <Ico.Arrow className="arrow" width="14" height="14"/>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── PRO REGISTER ──────────────────────────────────────────── */
function ProRegister({ back, done }) {
  const STEPS = ['Cuenta', 'Identidad', 'Credenciales', 'Práctica', 'Documentos', 'Revisión'];
  const [step, setStep] = useState(0);
  const [specialty, setSpecialty] = useState('cardio');
  const [modalities, setModalities] = useState(['video','async']);
  const [langs, setLangs] = useState(['Español']);
  const [fee, setFee] = useState(95);
  const [uploaded, setUploaded] = useState(['title']);
  const [terms, setTerms] = useState(false);

  const next = () => step < STEPS.length-1 ? setStep(s => s+1) : done();
  const prev = () => step > 0 ? setStep(s => s-1) : back();
  const tog  = (arr, set, v) => arr.includes(v) ? set(arr.filter(x => x!==v)) : set([...arr, v]);

  const specs = [
    {k:'cardio',l:'Cardiología',s:'CV'},{k:'mi',l:'Medicina interna',s:'MI'},{k:'mg',l:'Medicina general',s:'MG'},
    {k:'psiq',l:'Psiquiatría',s:'PSI'},{k:'pedia',l:'Pediatría',s:'PED'},{k:'gineco',l:'Ginecología',s:'GIN'},
    {k:'endo',l:'Endocrinología',s:'END'},{k:'neuro',l:'Neurología',s:'NEU'},{k:'derma',l:'Dermatología',s:'DER'},
  ];

  return (
    <>
      <div className="auth-form-top">
        <span className="crumb">Profesional · <b>{STEPS[step]}</b></span>
        <span style={{fontSize:13,color:'var(--ink-3)'}}>Paso <b style={{color:'var(--ink)'}}>{step+1}</b> de {STEPS.length}</span>
      </div>
      <div className="auth-form-body">
        <div className="auth-form-container wide">
          <Stepper steps={STEPS} current={step}/>

          {step === 0 && (
            <>
              <h1 className="auth-form-title">Crea tu cuenta <em>profesional</em></h1>
              <p className="auth-form-sub">Tu correo será tu identificador principal. Recomendamos uno institucional.</p>
              <button className="oauth" style={{marginBottom:14}}>
                <span className="glyph" style={{fontSize:17,fontWeight:700,color:'#4285F4'}}>G</span>
                Continuar con Google
              </button>
              <div className="divider-or">o con tu correo</div>
              <div className="field" style={{marginBottom:14}}>
                <label className="field-label">Correo profesional</label>
                <input type="email" defaultValue="a.velarde@incor.gob.pe"/>
                <div className="field-help ok">Dominio institucional detectado: <b>incor.gob.pe</b></div>
              </div>
              <div className="row" style={{gap:12}}>
                <div className="field" style={{flex:1}}><label className="field-label">Contraseña</label><input type="password" defaultValue="********"/></div>
                <div className="field" style={{flex:1}}><label className="field-label">Confirmar</label><input type="password" defaultValue="********"/></div>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h1 className="auth-form-title">Datos <em>personales</em></h1>
              <p className="auth-form-sub">Verificamos tu identidad contra RENIEC y SUSALUD para proteger a los pacientes.</p>
              <div className="row" style={{gap:12}}>
                <div className="field" style={{flex:1}}><label className="field-label">Nombres</label><input type="text" defaultValue="Astrid Lucía"/></div>
                <div className="field" style={{flex:1}}><label className="field-label">Apellidos</label><input type="text" defaultValue="Velarde Cárdenas"/></div>
              </div>
              <div className="row" style={{gap:12,marginTop:12}}>
                <div className="field" style={{flex:1}}>
                  <label className="field-label">DNI</label>
                  <input type="text" defaultValue="41 256 783"/>
                  <div className="field-help ok">✓ Verificado en RENIEC</div>
                </div>
                <div className="field" style={{flex:1}}><label className="field-label">Fecha de nacimiento</label><input type="date" defaultValue="1986-09-22"/></div>
              </div>
              <div className="row" style={{gap:12,marginTop:12}}>
                <div className="field with-pre" style={{flex:1}}>
                  <label className="field-label">Teléfono profesional</label>
                  <span className="pre">+51</span>
                  <input type="text" defaultValue="998 124 005"/>
                </div>
                <div className="field" style={{flex:1}}>
                  <label className="field-label">Ciudad de práctica</label>
                  <select defaultValue="lima"><option value="lima">Lima</option><option>Arequipa</option><option>Cusco</option></select>
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="auth-form-title">Tus <em>credenciales</em> profesionales</h1>
              <p className="auth-form-sub">Validamos tu colegiatura ante SUSALUD automáticamente. Sin esto no podrás recibir pacientes.</p>
              <div className="row" style={{gap:12,marginBottom:18}}>
                <div className="field" style={{flex:1}}>
                  <label className="field-label">Tipo de profesional</label>
                  <select defaultValue="medico"><option value="medico">Médico</option><option value="psico">Psicólogo</option><option value="enf">Enfermero/a</option><option value="nutri">Nutricionista</option></select>
                </div>
                <div className="field" style={{flex:1}}>
                  <label className="field-label">N° de colegiatura</label>
                  <input type="text" defaultValue="CMP 64 821"/>
                  <div className="field-help ok">✓ Verificado · CMP · activo</div>
                </div>
              </div>
              <div className="section-h" style={{marginTop:0}}>Especialidad principal</div>
              <div className="section-sub">Selecciona la más representativa de tu práctica.</div>
              <div className="spec-grid">
                {specs.map(s => (
                  <button key={s.k} className={`spec-card ${specialty === s.k ? 'on' : ''}`} onClick={() => setSpecialty(s.k)}>
                    <div className="sl">{s.l}</div><div className="ss">{s.s}</div>
                  </button>
                ))}
              </div>
              <div className="row" style={{gap:12,marginTop:18}}>
                <div className="field" style={{flex:1}}><label className="field-label">Años de servicio</label><input type="text" defaultValue="9"/></div>
                <div className="field" style={{flex:2}}><label className="field-label">Universidad de pregrado</label><input type="text" defaultValue="UPCH · Cayetano Heredia"/></div>
                <div className="field" style={{flex:1}}><label className="field-label">Año de egreso</label><input type="text" defaultValue="2014"/></div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h1 className="auth-form-title">Tu <em>práctica</em> en SynapCare</h1>
              <p className="auth-form-sub">Define cómo, cuándo y a qué tarifa atiendes. Puedes modificarlo en cualquier momento.</p>
              <div className="section-h" style={{marginTop:0}}>Modalidades de atención</div>
              <div style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:20}}>
                {[{k:'video',l:'Videoconsulta'},{k:'async',l:'Chat asíncrono'},{k:'phone',l:'Teléfono'},{k:'inperson',l:'Presencial'}].map(m => (
                  <span key={m.k} className={`chip ${modalities.includes(m.k)?'on':''}`} onClick={() => tog(modalities,setModalities,m.k)}>
                    {modalities.includes(m.k) && <Ico.Check width="10" height="10"/>} {m.l}
                  </span>
                ))}
              </div>
              <div className="section-h">Tarifa por sesión</div>
              <div style={{padding:'14px 18px',background:'var(--bg-2)',borderRadius:12,marginBottom:20}}>
                <div className="between" style={{marginBottom:10}}>
                  <span style={{fontSize:13,color:'var(--ink-3)'}}>Por consulta estándar (45 min)</span>
                  <span style={{fontFamily:'var(--display)',fontSize:34,color:'var(--accent)'}}>S/ {fee}</span>
                </div>
                <input type="range" min="40" max="200" step="5" value={fee} onChange={e => setFee(+e.target.value)}
                  style={{width:'100%',accentColor:'var(--ink)',height:4}}/>
                <div style={{display:'flex',justifyContent:'space-between',fontFamily:'var(--mono)',fontSize:10.5,color:'var(--muted)',marginTop:6}}>
                  <span>S/ 40</span><span style={{fontSize:11,color:'var(--ink-3)'}}>Comisión SynapCare: 8%</span><span>S/ 200</span>
                </div>
              </div>
              <div className="section-h">Idiomas</div>
              <div style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:18}}>
                {['Español','Quechua','Aymara','Inglés','Portugués'].map(l => (
                  <span key={l} className={`chip ${langs.includes(l)?'on':''}`} onClick={() => tog(langs,setLangs,l)}>
                    {langs.includes(l) && <Ico.Check width="10" height="10"/>} {l}
                  </span>
                ))}
              </div>
              <div className="field">
                <label className="field-label">Biografía profesional <span className="hint">visible a pacientes</span></label>
                <textarea rows="3" defaultValue="Especialista en cardiología preventiva con 9 años de experiencia. Enfoque en pacientes adultos jóvenes con hipertensión incipiente y riesgo cardiometabólico."/>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <h1 className="auth-form-title">Sube tu <em>documentación</em></h1>
              <p className="auth-form-sub">Archivos cifrados en S3 con KMS. Solo revisados por nuestro equipo de verificación.</p>
              <div className="upload-grid">
                {[
                  {k:'title',l:'Título profesional',s:'PDF o JPG · obligatorio'},
                  {k:'cmp',l:'Carné de colegiatura',s:'CMP / CPP · obligatorio'},
                  {k:'spec',l:'Certificado de especialidad',s:'Si aplica'},
                  {k:'cv',l:'CV profesional',s:'Opcional · PDF'},
                ].map(d => {
                  const up = uploaded.includes(d.k);
                  return (
                    <div key={d.k} className={`upload ${up?'uploaded':''}`}
                      onClick={() => setUploaded(u => up ? u.filter(x=>x!==d.k) : [...u,d.k])}>
                      <div className="row-inline">
                        <div className="iconbox">{up ? <Ico.Check width="16" height="16"/> : <Ico.Doc/>}</div>
                        <div><div className="ul">{d.l}</div><div className="us">{up ? 'titulo-2014.pdf · subido' : d.s}</div></div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="section-h">Cuenta bancaria</div>
              <div className="row" style={{gap:12}}>
                <div className="field" style={{flex:1}}>
                  <label className="field-label">Banco</label>
                  <select defaultValue="bcp"><option value="bcp">BCP</option><option>BBVA</option><option>Interbank</option><option>Scotiabank</option></select>
                </div>
                <div className="field" style={{flex:2}}><label className="field-label">CCI · 20 dígitos</label><input type="text" defaultValue="00219400123456789012"/></div>
              </div>
              <div className="info-box amber" style={{marginTop:14,fontSize:12.5,color:'var(--amber-ink)'}}>
                <b>Tiempo de verificación:</b>&nbsp;24 a 72 horas hábiles. Te notificaremos por correo cuando tu cuenta esté aprobada.
              </div>
            </>
          )}

          {step === 5 && (
            <>
              <h1 className="auth-form-title">Revisa antes de <em>enviar</em></h1>
              <p className="auth-form-sub">Confirma que todos los datos son correctos. Podrás editar desde tu perfil después.</p>
              {[
                { t:'01 · Identidad', st:1, items:[['Nombre','Astrid Lucía Velarde Cárdenas'],['DNI','41 256 783 · ✓ verificado'],['Correo','a.velarde@incor.gob.pe']] },
                { t:'02 · Credenciales', st:2, items:[['Colegiatura','CMP 64 821 · ✓ verificado'],['Especialidad','Cardiología clínica'],['Experiencia','9 años · UPCH 2014']] },
                { t:'03 · Práctica', st:3, items:[['Modalidades',modalities.join(' · ')],['Tarifa',`S/ ${fee} por sesión`],['Idiomas',langs.join(' · ')]] },
                { t:'04 · Documentos', st:4, items:[['Adjuntos',`${uploaded.length} de 4 archivos`],['Cuenta bancaria','BCP · ··· 9012']] },
              ].map((b,i) => (
                <div key={i} className="review-block">
                  <div className="review-h">
                    <span className="rl">{b.t}</span>
                    <span className="ra" onClick={() => setStep(b.st)}>Editar</span>
                  </div>
                  <div className="kv" style={{fontSize:13.5}}>
                    {b.items.map(([k,v],j) => <span key={j} style={{display:'contents'}}><dt>{k}</dt><dd>{v}</dd></span>)}
                  </div>
                </div>
              ))}
              <label className={`check ${terms?'checked':''}`} onClick={() => setTerms(v => !v)} style={{marginTop:18}}>
                <span className="box">{terms && <Ico.Check width="11" height="11"/>}</span>
                <span>Declaro bajo juramento que la información es verdadera. Acepto los <a href="#">Términos para profesionales</a> y la <a href="#">Política de datos clínicos</a>.</span>
              </label>
            </>
          )}

          <div className="wizard-foot">
            <button className="btn" onClick={prev}><Ico.Back width="14" height="14"/> {step===0?'Cambiar rol':'Atrás'}</button>
            <span className="mono" style={{fontSize:11,color:'var(--muted)'}}>{step+1} / {STEPS.length}</span>
            <button className="btn accent" onClick={next} disabled={step===STEPS.length-1 && !terms}>
              {step===STEPS.length-1?'Enviar para verificación':'Continuar'} <Ico.Arrow className="arrow" width="14" height="14"/>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── SUCCESS ───────────────────────────────────────────────── */
function SuccessScreen({ role, onStart }) {
  return (
    <>
      <div className="auth-form-top">
        <span className="crumb">Cuenta · <b>Creada</b></span>
        <span className="link" style={{cursor:'pointer'}} onClick={onStart}><b style={{color:'var(--accent)'}}>Volver al inicio</b></span>
      </div>
      <div className="auth-form-body">
        <div className="auth-form-container">
          <div className="success">
            <div className="ring">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5"/>
              </svg>
            </div>
            <h1 className="auth-form-title" style={{margin:'0 0 8px'}}>
              {role === 'patient' ? <>¡Bienvenida a <em>SynapCare</em>!</> : <>Cuenta enviada para <em>verificación</em></>}
            </h1>
            <p className="auth-form-sub" style={{maxWidth:'46ch',margin:'0 auto 28px'}}>
              {role === 'patient'
                ? 'Tu cuenta está activa. Vamos a comenzar con un breve análisis con Synap para conectarte con el profesional adecuado.'
                : 'Hemos recibido tu documentación. Nuestro equipo verificará tu colegiatura en las próximas 24 a 72 horas hábiles.'}
            </p>
            <div style={{padding:18,background:'var(--bg-2)',borderRadius:12,textAlign:'left',margin:'0 auto 24px',maxWidth:400}}>
              <div className="auth-eyebrow" style={{marginBottom:10}}>Próximos pasos</div>
              {(role === 'patient' ? ['Hablar con Synap sobre cómo te sientes','Recibir profesionales compatibles','Agendar tu primera videoconsulta'] : ['Esperar la validación de credenciales','Configurar tu disponibilidad horaria','Recibir tus primeros pacientes vía matching']).map((t,i) => (
                <div key={i} style={{display:'flex',gap:10,padding:'8px 0',alignItems:'center',borderBottom:i<2?'1px dashed var(--line)':'none'}}>
                  <div style={{width:22,height:22,borderRadius:99,background:'var(--card)',border:'1px solid var(--line)',display:'grid',placeItems:'center',fontFamily:'var(--mono)',fontSize:10.5,fontWeight:600,color:'var(--ink-3)',flexShrink:0}}>{i+1}</div>
                  <span style={{fontSize:13.5}}>{t}</span>
                </div>
              ))}
            </div>
            <button className="btn accent" style={{padding:'13px 24px'}} onClick={onStart}>
              {role === 'patient' ? 'Ir a la plataforma' : 'Ir a mi panel'} <Ico.Arrow className="arrow" width="14" height="14"/>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── AuthPage root ─────────────────────────────────────────── */
export default function AuthPage() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState('login'); // login | role | patient | pro | success
  const [role,  setRole]  = useState(null);

  const goApp = () => navigate('/app/users');

  return (
    <div className="auth-shell">
      <BrandPane phase={phase}/>
      <div className="auth-form-pane">
        {phase === 'login'   && <Login goRegister={() => setPhase('role')} goApp={goApp}/>}
        {phase === 'role'    && <RoleSelect onPick={r => { setRole(r); setPhase(r); }} goLogin={() => setPhase('login')}/>}
        {phase === 'patient' && <PatientRegister back={() => setPhase('role')} done={() => setPhase('success')}/>}
        {phase === 'pro'     && <ProRegister     back={() => setPhase('role')} done={() => setPhase('success')}/>}
        {phase === 'success' && <SuccessScreen   role={role} onStart={goApp}/>}
      </div>
    </div>
  );
}
