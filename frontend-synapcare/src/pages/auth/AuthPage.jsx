import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Ico from '../../assets/icons.jsx';
import {
  signIn, signInWithRedirect,
  signUp, confirmSignUp, resendSignUpCode, autoSignIn,
} from 'aws-amplify/auth';

/* ── Error helpers ──────────────────────────────────────────── */
function getFriendlyError(err) {
  const map = {
    InvalidPasswordException:  'La contraseña no cumple los requisitos (mín. 8 caracteres, al menos una mayúscula y un número).',
    InvalidParameterException: 'Verifica los datos ingresados.',
    CodeMismatchException:     'El código es incorrecto. Revisa tu correo e intenta de nuevo.',
    ExpiredCodeException:      'El código expiró. Solicita uno nuevo con el botón de reenvío.',
    LimitExceededException:    'Demasiados intentos. Espera unos minutos e intenta de nuevo.',
    NotAuthorizedException:    'Correo o contraseña incorrectos.',
    UserNotFoundException:     'No encontramos una cuenta con ese correo.',
  };
  return map[err.name] ?? err.message ?? 'Ocurrió un error inesperado.';
}

function ErrorMsg({ msg }) {
  if (!msg) return null;
  return (
    <div style={{
      fontSize: 12.5, color: 'var(--accent-ink)', padding: '9px 13px',
      background: 'var(--accent-soft)', borderRadius: 8, marginBottom: 12, lineHeight: 1.45,
    }}>{msg}</div>
  );
}

/* ── Shared sub-components ──────────────────────────────────── */
function PasswordStrength({ pw }) {
  const s = Math.min(4, Math.floor(pw.length / 3));
  const labels = ['Muy corta', 'Débil', 'Regular', 'Segura', 'Muy segura'];
  if (!pw) return null;
  return (
    <>
      <div className="strength">
        {[1,2,3,4].map(n => <span key={n} className={s >= n ? `s${n}` : ''}/>)}
      </div>
      <div className="field-help ok">{labels[s]} · {s}/4</div>
    </>
  );
}

function PwField({ value, onChange, label, hint, disabled }) {
  const [show, setShow] = useState(false);
  return (
    <div className="field">
      {label && <label className="field-label">{label}{hint && <span className="hint">{hint}</span>}</label>}
      <div className="pw-field">
        <input
          style={{width:'100%',padding:'10px 44px 10px 13px',border:'1px solid var(--line)',
            borderRadius:10,background:'var(--card)',fontSize:13.5,outline:'none'}}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder="••••••••"
          disabled={disabled}
        />
        <button className="pw-toggle" type="button" onClick={() => setShow(v => !v)}>
          {show ? <Ico.EyeOff width="15" height="15"/> : <Ico.Eye width="15" height="15"/>}
        </button>
      </div>
    </div>
  );
}

function OtpBanner({ email }) {
  return (
    <div className="otp-banner">
      <div className="otp-banner-icon">!</div>
      <div>
        <div className="otp-banner-title">Verifica tu correo antes de continuar</div>
        <div className="otp-banner-sub">
          Enviamos un código de 6 dígitos a <b>{email || 'tu correo'}</b>.
          Si no lo ves, revisa tu carpeta de <b>Spam o Correo no deseado</b>.
          Sin verificar no podrás continuar.
        </div>
      </div>
    </div>
  );
}

function OtpInputs({ otp, onChange, disabled }) {
  return (
    <div className="otp">
      {otp.map((d, i) => (
        <input
          key={i}
          id={`otp-${i}`}
          type="text"
          inputMode="numeric"
          maxLength="1"
          value={d}
          onChange={e => onChange(i, e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Backspace' && !d && i > 0)
              document.getElementById(`otp-${i-1}`)?.focus();
          }}
          disabled={disabled}
        />
      ))}
    </div>
  );
}

/* ── Brand pane (left) ─────────────────────────────────────── */
function BrandPane({ phase }) {
  const copy = {
    login:   { h: ['Bienvenido', 'de ', 'vuelta.'],       p: 'Continúa con tu cuenta para acceder a tu historial, agendar consultas o atender a tus pacientes.' },
    role:    { h: ['Empieza por', 'contarnos ', 'quién eres.'], p: 'La plataforma se adapta a tu rol. Si eres paciente, te conectamos con el profesional indicado.' },
    patient: { h: ['Tu salud,', 'al ', 'alcance.'],       p: 'Crea tu cuenta en menos de 2 minutos. Synap te orientará a la especialidad correcta desde el primer ingreso.' },
    pro:     { h: ['Atiende', 'desde ', 'donde estés.'],  p: 'Validamos tu colegiatura con SUSALUD y te asignamos pacientes cuyo perfil clínico calza con tu especialidad.' },
    success: { h: ['Listo.', 'Cuenta ', 'creada.'],       p: 'Ya puedes empezar a usar SynapCare. Te enviamos un correo de confirmación con los próximos pasos.' },
  }[phase] ?? { h: ['SynapCare'], p: '' };

  return (
    <div className="auth-brand">
      <svg className="auth-brand-art" viewBox="0 0 560 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="rg1" cx="78%" cy="18%" r="55%">
            <stop offset="0%"   stopColor="oklch(60% 0.12 25 / 0.28)"/>
            <stop offset="100%" stopColor="transparent"/>
          </radialGradient>
        </defs>
        <rect width="560" height="800" fill="url(#rg1)"/>
        <g stroke="oklch(85% 0.02 80 / 0.07)" strokeWidth="1" fill="none">
          {Array.from({length:16}).map((_,i) => <circle key={i} cx="480" cy="110" r={35+i*22}/>)}
          {Array.from({length:12}).map((_,i) => <circle key={100+i} cx="70" cy="700" r={28+i*24}/>)}
        </g>
        <g stroke="oklch(85% 0.02 80 / 0.09)" strokeWidth="0.6" fill="none">
          <path d="M 0 480 Q 200 400 400 480 T 800 480"/>
          <path d="M 0 530 Q 200 450 400 530 T 800 530"/>
          <path d="M 0 580 Q 200 500 400 580 T 800 580"/>
        </g>
      </svg>
      <div className="auth-brand-top">
        <span style={{color:'var(--accent)'}}><Ico.Mark/></span>
        <div>
          <div className="auth-brand-name">Synap<em>Care</em></div>
          <div className="auth-brand-sub">Telesalud · Perú</div>
        </div>
      </div>
      <div className="auth-brand-hero">
        <h1>{copy.h[0]}<br/>{copy.h[1]}<em>{copy.h[2]}</em></h1>
        <p>{copy.p}</p>
        <div className="auth-feature-list">
          {[
            {icon:<Ico.AI width="14" height="14"/>,l:'Emparejamiento por IA',d:'Algoritmo semántico que conecta síntomas con la especialidad correcta.'},
            {icon:<Ico.Video width="14" height="14"/>,l:'Videoconsulta WebRTC',d:'Baja latencia, cifrado punto a punto, bitrate adaptativo según red.'},
            {icon:<Ico.Lock width="14" height="14"/>,l:'Datos cifrados y consentidos',d:'TLS 1.3 en tránsito, KMS en reposo. Tú decides qué se comparte.'},
          ].map((f,i) => (
            <div key={i} className="auth-feature">
              <div className="glyph">{f.icon}</div>
              <div><div className="fl">{f.l}</div><div className="fd">{f.d}</div></div>
            </div>
          ))}
        </div>
      </div>
      <div className="auth-brand-footer"><span>v0.4.2 · prototipo tesis</span></div>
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
            {i < steps.length-1 && <div className="step-line"/>}
          </span>
        );
      })}
    </div>
  );
}

/* ── LOGIN ─────────────────────────────────────────────────── */
function Login({ goRegister, goApp }) {
  const [email, setEmail]     = useState('');
  const [pw, setPw]           = useState('');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [unconfirmed, setUnconfirmed] = useState(false);

  const handleLogin = async () => {
    if (!email || !pw) { setError('Completa correo y contraseña.'); return; }
    setLoading(true); setError(''); setUnconfirmed(false);
    try {
      const { isSignedIn, nextStep } = await signIn({ username: email, password: pw });
      if (isSignedIn) {
        goApp();
      } else if (nextStep.signInStep === 'CONFIRM_SIGN_UP') {
        setUnconfirmed(true);
      } else {
        setError(`Paso adicional requerido: ${nextStep.signInStep}`);
      }
    } catch (err) {
      if (err.name === 'UserNotConfirmedException') {
        setUnconfirmed(true);
      } else {
        setError(getFriendlyError(err));
      }
    } finally { setLoading(false); }
  };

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
            <button className="oauth" onClick={() => signInWithRedirect({ provider: 'Google' })} disabled={loading}>
              <span className="glyph" style={{background:'linear-gradient(135deg,#4285F4,#34A853,#FBBC05,#EA4335)',WebkitBackgroundClip:'text',backgroundClip:'text',color:'transparent',fontSize:17,fontWeight:700}}>G</span>
              Continuar con Google
            </button>
            <button className="oauth" disabled title="Próximamente">
              <span className="glyph" style={{color:'#0078D4',fontSize:17}}>⊞</span>
              Continuar con Microsoft
            </button>
          </div>

          <div className="divider-or">o con tu correo</div>

          <div className="field" style={{marginBottom:14}}>
            <label className="field-label">Correo electrónico</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="tu@correo.com" disabled={loading}/>
          </div>

          <PwField value={pw} onChange={e => setPw(e.target.value)} label="Contraseña" disabled={loading}/>

          <ErrorMsg msg={error}/>

          {unconfirmed && (
            <div className="exists-box" style={{marginBottom:14}}>
              <div className="exists-box-title">Correo no verificado</div>
              <div className="exists-box-sub">
                Tu cuenta aún no está verificada. Revisa tu correo (incluyendo Spam) para encontrar el código de verificación o regístrate nuevamente para recibir uno nuevo.
              </div>
              <div className="exists-box-btns">
                <button className="btn sm" onClick={goRegister}>Registrarme</button>
              </div>
            </div>
          )}

          <label className={`check ${remember?'checked':''}`} onClick={() => setRemember(v => !v)} style={{marginBottom:16}}>
            <span className="box">{remember && <Ico.Check width="11" height="11"/>}</span>
            <span>Recordar mi sesión en este dispositivo</span>
          </label>

          <button className="btn primary" style={{width:'100%',padding:'13px 18px',fontSize:14.5}}
            onClick={handleLogin} disabled={loading} onKeyDown={e => e.key==='Enter' && handleLogin()}>
            {loading ? 'Verificando…' : <>Iniciar sesión <Ico.Arrow className="arrow" width="15" height="15"/></>}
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
          <div className="auth-eyebrow">Tipo de cuenta</div>
          <h1 className="auth-form-title">¿Cómo usarás <em>SynapCare</em>?</h1>
          <p className="auth-form-sub">Tu rol determina los datos que te pediremos y la experiencia que verás.</p>
          <div className="role-cards">
            {[
              {k:'patient',icon:<Ico.Patient width="22" height="22"/>,h:'Soy paciente',
                p:'Busco orientación clínica, agendar consultas con profesionales acreditados o llevar registro de mi salud.',meta:['~2 min','4 campos']},
              {k:'pro',icon:<Ico.Pro width="22" height="22"/>,h:'Soy profesional de salud',
                p:'Médico, enfermero/a o psicólogo/a. Quiero atender pacientes vía telesalud.',meta:['~5 min','7 pasos','verificación']},
            ].map(r => (
              <button key={r.k} className={`role-card ${hovered===r.k?'selected':''}`}
                onMouseEnter={() => setHovered(r.k)} onMouseLeave={() => setHovered(null)}
                onClick={() => onPick(r.k)}>
                <div className="badge">{r.icon}</div>
                <h3>{r.h}</h3><p>{r.p}</p>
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
  const STEPS = ['Cuenta', 'Verificación', 'Datos personales', 'Salud'];
  const [step, setStep]           = useState(0);
  const [dir, setDir]             = useState('fwd');
  const [loading, setLoading]     = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [error, setError]         = useState('');
  const [existsBox, setExistsBox] = useState(false);

  const [fd, setFd] = useState({
    email: '', pw: '', pwConf: '',
    otp: ['','','','','',''],
    nombre: '', apellidos: '', dni: '', fechaNac: '', sexo: 'F', ciudad: 'lima', telefono: '',
    conditions: ['Hipertensión leve'], alergias: '', sangre: '', estatura: '', peso: '',
    terms: false,
  });
  const upd = (k, v) => setFd(f => ({ ...f, [k]: v }));

  const handleOtp = (i, val) => {
    const next = [...fd.otp]; next[i] = val.slice(-1);
    upd('otp', next);
    if (val && i < 5) document.getElementById(`otp-p-${i+1}`)?.focus();
  };

  const handleResend = async () => {
    setResendLoading(true); setError('');
    try { await resendSignUpCode({ username: fd.email }); }
    catch (err) { setError(getFriendlyError(err)); }
    finally { setResendLoading(false); }
  };

  const handleExistsResend = async () => {
    setResendLoading(true); setError('');
    try {
      await resendSignUpCode({ username: fd.email });
      setExistsBox(false);
      setDir('fwd'); setStep(1);
    } catch (err) {
      const alreadyConfirmed = err.name === 'InvalidParameterException' || err.name === 'NotAuthorizedException';
      setExistsBox(false);
      setError(alreadyConfirmed
        ? 'Esta cuenta ya está verificada. Por favor inicia sesión.'
        : getFriendlyError(err));
    } finally { setResendLoading(false); }
  };

  const goNext = async () => {
    setError(''); setExistsBox(false);

    if (step === 0) {
      if (!fd.email || fd.pw.length < 8) { setError('Correo y contraseña (mín. 8 caracteres) son requeridos.'); return; }
      if (fd.pw !== fd.pwConf) { setError('Las contraseñas no coinciden.'); return; }
      setLoading(true);
      try {
        await signUp({
          username: fd.email,
          password: fd.pw,
          options: { userAttributes: { email: fd.email, 'custom:role': 'patient' }, autoSignIn: true },
        });
        setDir('fwd'); setStep(1);
      } catch (err) {
        if (err.name === 'UsernameExistsException') setExistsBox(true);
        else setError(getFriendlyError(err));
      } finally { setLoading(false); }

    } else if (step === 1) {
      const code = fd.otp.join('');
      if (code.length < 6) { setError('Ingresa el código completo de 6 dígitos.'); return; }
      setLoading(true);
      try {
        await confirmSignUp({ username: fd.email, confirmationCode: code });
        try { await autoSignIn(); } catch { /* best-effort */ }
        setDir('fwd'); setStep(2);
      } catch (err) { setError(getFriendlyError(err)); }
      finally { setLoading(false); }

    } else if (step < STEPS.length - 1) {
      setDir('fwd'); setStep(s => s + 1);
    } else {
      done();
    }
  };

  const goPrev = () => {
    if (step === 0) { back(); return; }
    setDir('back'); setStep(s => s - 1);
  };

  return (
    <>
      <div className="auth-form-top">
        <span className="crumb">Crear cuenta · Paciente · <b>{STEPS[step]}</b></span>
        <span style={{fontSize:13,color:'var(--ink-3)'}}>Paso <b style={{color:'var(--ink)'}}>{step+1}</b> de {STEPS.length}</span>
      </div>
      <div className="auth-form-body">
        <div className="auth-form-container">
          <Stepper steps={STEPS} current={step}/>

          <div key={`p-${step}-${dir}`} className={dir === 'fwd' ? 'step-fwd' : 'step-back'}>

            {step === 0 && (
              <>
                <h1 className="auth-form-title">Crea tu <em>cuenta</em></h1>
                <p className="auth-form-sub">Empieza con tu correo. También puedes continuar con Google.</p>
                <button className="oauth" style={{marginBottom:14}}
                  onClick={() => signInWithRedirect({ provider: 'Google' })} disabled={loading}>
                  <span className="glyph" style={{fontSize:17,fontWeight:700,color:'#4285F4'}}>G</span>
                  Continuar con Google
                </button>
                <div className="divider-or">o con tu correo</div>
                <div className="field" style={{marginBottom:12}}>
                  <label className="field-label">Correo electrónico</label>
                  <input type="email" value={fd.email} onChange={e => upd('email',e.target.value)}
                    placeholder="tu@correo.pe" disabled={loading}/>
                </div>
                <div className="row" style={{gap:12,alignItems:'flex-start'}}>
                  <div style={{flex:1}}>
                    <PwField value={fd.pw} onChange={e => upd('pw',e.target.value)}
                      label="Crea una contraseña" hint="mín. 8 caracteres" disabled={loading}/>
                    <PasswordStrength pw={fd.pw}/>
                  </div>
                  <div style={{flex:1}}>
                    <PwField value={fd.pwConf} onChange={e => upd('pwConf',e.target.value)}
                      label="Confirma tu contraseña" disabled={loading}/>
                  </div>
                </div>
                <ErrorMsg msg={error}/>
                {existsBox && (
                  <div className="exists-box">
                    <div className="exists-box-title">Ya existe una cuenta con este correo</div>
                    <div className="exists-box-sub">
                      Si aún no la verificaste, puedes ingresar el código que recibiste o solicitar uno nuevo.
                    </div>
                    <div className="exists-box-btns">
                      <button className="btn accent sm" onClick={() => { setExistsBox(false); setDir('fwd'); setStep(1); }}>
                        Tengo el código
                      </button>
                      <button className="btn sm" onClick={handleExistsResend} disabled={resendLoading}>
                        {resendLoading ? 'Enviando…' : 'Enviar nuevo código'}
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {step === 1 && (
              <>
                <h1 className="auth-form-title">Verifica tu <em>correo</em></h1>
                <OtpBanner email={fd.email}/>
                <OtpInputs
                  otp={fd.otp}
                  onChange={(i, val) => {
                    const next = [...fd.otp]; next[i] = val.slice(-1);
                    upd('otp', next);
                    if (val && i < 5) document.getElementById(`otp-${i+1}`)?.focus();
                  }}
                  disabled={loading}
                />
                <div style={{textAlign:'center',fontSize:12.5,color:'var(--ink-3)',marginBottom:18}}>
                  ¿No lo recibiste?{' '}
                  <button onClick={handleResend} disabled={resendLoading || loading}
                    style={{background:'none',border:'none',color:'var(--accent)',cursor:'pointer',
                      textDecoration:'underline',fontSize:12.5,padding:0,fontFamily:'inherit'}}>
                    {resendLoading ? 'Enviando…' : 'Reenviar código'}
                  </button>
                </div>
                <ErrorMsg msg={error}/>
              </>
            )}

            {step === 2 && (
              <>
                <h1 className="auth-form-title">Cuéntanos sobre <em>ti</em></h1>
                <p className="auth-form-sub">Estos datos viajan cifrados y solo se comparten con los profesionales que tú autorices.</p>
                <div className="row" style={{gap:12,marginBottom:0}}>
                  <div className="field" style={{flex:1}}><label className="field-label">Nombres</label>
                    <input type="text" value={fd.nombre} onChange={e => upd('nombre',e.target.value)}/></div>
                  <div className="field" style={{flex:1}}><label className="field-label">Apellidos</label>
                    <input type="text" value={fd.apellidos} onChange={e => upd('apellidos',e.target.value)}/></div>
                </div>
                <div className="row" style={{gap:12,marginTop:12}}>
                  <div className="field" style={{flex:1}}><label className="field-label">DNI</label>
                    <input type="text" value={fd.dni} onChange={e => upd('dni',e.target.value)} maxLength={8}/></div>
                  <div className="field" style={{flex:1}}><label className="field-label">Fecha de nacimiento</label>
                    <input type="date" value={fd.fechaNac} onChange={e => upd('fechaNac',e.target.value)}/></div>
                </div>
                <div className="row" style={{gap:12,marginTop:12}}>
                  <div className="field" style={{flex:1}}><label className="field-label">Sexo biológico</label>
                    <select value={fd.sexo} onChange={e => upd('sexo',e.target.value)}>
                      <option value="F">Femenino</option><option value="M">Masculino</option><option value="O">Otro / prefiero no decir</option>
                    </select></div>
                  <div className="field" style={{flex:1}}><label className="field-label">Ciudad</label>
                    <select value={fd.ciudad} onChange={e => upd('ciudad',e.target.value)}>
                      <option value="lima">Lima Metropolitana</option><option value="arequipa">Arequipa</option><option value="cusco">Cusco</option>
                    </select></div>
                </div>
                <div className="field with-pre" style={{marginTop:12}}>
                  <label className="field-label">Teléfono móvil</label>
                  <span className="pre">+51</span>
                  <input type="text" value={fd.telefono} onChange={e => upd('telefono',e.target.value)} maxLength={9}/>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h1 className="auth-form-title">Tu información <em>clínica</em> base</h1>
                <p className="auth-form-sub">Opcional — ayuda al algoritmo a sugerirte profesionales adecuados.</p>
                <div className="field">
                  <label className="field-label">Condiciones de salud previas</label>
                  <div style={{display:'flex',flexWrap:'wrap',gap:6,marginTop:4}}>
                    {fd.conditions.map((c,i) => (
                      <span key={i} className="chip on">{c}
                        <span style={{opacity:.5,marginLeft:4,cursor:'pointer'}}
                          onClick={() => upd('conditions', fd.conditions.filter((_,j) => j!==i))}>×</span>
                      </span>
                    ))}
                    {['Diabetes','Asma','Ansiedad','Insomnio','Hipertensión leve']
                      .filter(s => !fd.conditions.includes(s))
                      .map(s => (
                        <span key={s} className="chip" onClick={() => upd('conditions',[...fd.conditions,s])}>
                          <Ico.Plus width="10" height="10"/> {s}
                        </span>
                      ))}
                  </div>
                  <div className="field-help">Puedes agregar más después desde tu perfil.</div>
                </div>
                <div className="field" style={{marginTop:14}}>
                  <label className="field-label">Alergias conocidas</label>
                  <textarea value={fd.alergias} onChange={e => upd('alergias',e.target.value)}
                    placeholder="Medicamentos, alimentos u otras…"/>
                </div>
                <div className="row" style={{gap:12,marginTop:12}}>
                  <div className="field" style={{flex:1}}><label className="field-label">Tipo de sangre</label>
                    <select value={fd.sangre} onChange={e => upd('sangre',e.target.value)}>
                      <option value="">No lo sé</option>
                      {['O+','O−','A+','A−','B+','B−','AB+','AB−'].map(v => <option key={v}>{v}</option>)}
                    </select></div>
                  <div className="field" style={{flex:1}}><label className="field-label">Estatura · cm</label>
                    <input type="text" value={fd.estatura} onChange={e => upd('estatura',e.target.value)}/></div>
                  <div className="field" style={{flex:1}}><label className="field-label">Peso · kg</label>
                    <input type="text" value={fd.peso} onChange={e => upd('peso',e.target.value)}/></div>
                </div>
                <div className="info-box lavender" style={{marginTop:14}}>
                  <Ico.AI width="14" height="14" style={{color:'var(--lavender-ink)',marginTop:2,flexShrink:0}}/>
                  <div style={{fontSize:12.5,color:'var(--lavender-ink)',lineHeight:1.5}}>
                    Estos datos alimentan el vector de perfil que usa la IA. Nunca se comparten con terceros.
                  </div>
                </div>
                <label className={`check ${fd.terms?'checked':''}`} onClick={() => upd('terms',!fd.terms)} style={{marginTop:16}}>
                  <span className="box">{fd.terms && <Ico.Check width="11" height="11"/>}</span>
                  <span>He leído y acepto los <a href="#">Términos de servicio</a> y la <a href="#">Política de privacidad de datos de salud</a>.</span>
                </label>
              </>
            )}

          </div>{/* step-anim wrapper */}

          <div className="wizard-foot">
            <button className="btn" onClick={goPrev} disabled={loading}>
              <Ico.Back width="14" height="14"/> {step===0?'Cambiar rol':'Atrás'}
            </button>
            <span className="mono" style={{fontSize:11,color:'var(--muted)'}}>{step+1} / {STEPS.length}</span>
            <button className="btn accent" onClick={goNext}
              disabled={loading || (step===STEPS.length-1 && !fd.terms)}>
              {loading ? 'Procesando…' : step===STEPS.length-1 ? 'Crear cuenta' : 'Continuar'}
              {' '}<Ico.Arrow className="arrow" width="14" height="14"/>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── Specialties by profession ─────────────────────────────── */
const SPECS = {
  medico: [
    {k:'cardio',l:'Cardiología',s:'CV'},{k:'mi',l:'Medicina interna',s:'MI'},{k:'mg',l:'Medicina general',s:'MG'},
    {k:'psiq',l:'Psiquiatría',s:'PSI'},{k:'pedia',l:'Pediatría',s:'PED'},{k:'gineco',l:'Ginecología',s:'GIN'},
    {k:'endo',l:'Endocrinología',s:'END'},{k:'neuro',l:'Neurología',s:'NEU'},{k:'derma',l:'Dermatología',s:'DER'},
  ],
  enfermero: [
    {k:'gen',l:'Enfermería general',s:'EG'},{k:'emer',l:'Emergencias y trauma',s:'ET'},
    {k:'uci',l:'UCI / Cuidados intensivos',s:'UCI'},{k:'ped',l:'Pediatría',s:'PED'},
    {k:'sm',l:'Salud mental',s:'SM'},{k:'neo',l:'Neonatología',s:'NEO'},
    {k:'onco',l:'Oncología',s:'ONC'},{k:'com',l:'Comunitaria',s:'COM'},
  ],
  psicologo: [
    {k:'clin',l:'Clínica y de la salud',s:'CLI'},{k:'neuro',l:'Neuropsicología',s:'NEU'},
    {k:'org',l:'Organizacional',s:'ORG'},{k:'edu',l:'Educativa',s:'EDU'},
    {k:'for',l:'Forense',s:'FOR'},{k:'inf',l:'Infantil y adolescente',s:'INF'},
    {k:'par',l:'Pareja y familia',s:'PAR'},
  ],
};
const COLEGIOS = { medico:'CMP', enfermero:'CEP', psicologo:'CPsP' };
const TIPO_LABELS = { medico:'Médico/a', enfermero:'Enfermero/a', psicologo:'Psicólogo/a' };

/* ── PRO REGISTER ──────────────────────────────────────────── */
function ProRegister({ back, done }) {
  const STEPS = ['Cuenta','Verificación','Identidad','Credenciales','Práctica','Documentos','Revisión'];
  const [step, setStep]           = useState(0);
  const [dir, setDir]             = useState('fwd');
  const [loading, setLoading]     = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [error, setError]         = useState('');
  const [existsBox, setExistsBox] = useState(false);

  const [fd, setFd] = useState({
    email: '', pw: '', pwConf: '',
    otp: ['','','','','',''],
    nombre: '', apellidos: '', dni: '', fechaNac: '', telefono: '', ciudad: 'lima',
    tipoPro: 'medico', colegiatura: '', especialidad: 'cardio',
    añosServicio: '', universidad: '', añoEgreso: '',
    modalities: ['video','async'], fee: 95, langs: ['Español'], bio: '',
    uploaded: ['title'],
    payMethod: 'transferencia', payBank: 'bcp', payCCI: '', payPhone: '', payName: '',
    terms: false,
  });
  const upd = (k, v) => setFd(f => ({ ...f, [k]: v }));
  const tog = (arr, k, v) => upd(k, arr.includes(v) ? arr.filter(x=>x!==v) : [...arr,v]);

  const handleResend = async () => {
    setResendLoading(true); setError('');
    try { await resendSignUpCode({ username: fd.email }); }
    catch (err) { setError(getFriendlyError(err)); }
    finally { setResendLoading(false); }
  };

  const handleExistsResend = async () => {
    setResendLoading(true); setError('');
    try {
      await resendSignUpCode({ username: fd.email });
      setExistsBox(false); setDir('fwd'); setStep(1);
    } catch (err) {
      const alreadyConfirmed = err.name === 'InvalidParameterException' || err.name === 'NotAuthorizedException';
      setExistsBox(false);
      setError(alreadyConfirmed
        ? 'Esta cuenta ya está verificada. Por favor inicia sesión.'
        : getFriendlyError(err));
    } finally { setResendLoading(false); }
  };

  const goNext = async () => {
    setError(''); setExistsBox(false);

    if (step === 0) {
      if (!fd.email || fd.pw.length < 8) { setError('Correo y contraseña (mín. 8 caracteres) son requeridos.'); return; }
      if (fd.pw !== fd.pwConf) { setError('Las contraseñas no coinciden.'); return; }
      setLoading(true);
      try {
        await signUp({
          username: fd.email,
          password: fd.pw,
          options: { userAttributes: { email: fd.email, 'custom:role': 'professional' }, autoSignIn: true },
        });
        setDir('fwd'); setStep(1);
      } catch (err) {
        if (err.name === 'UsernameExistsException') setExistsBox(true);
        else setError(getFriendlyError(err));
      } finally { setLoading(false); }

    } else if (step === 1) {
      const code = fd.otp.join('');
      if (code.length < 6) { setError('Ingresa el código completo de 6 dígitos.'); return; }
      setLoading(true);
      try {
        await confirmSignUp({ username: fd.email, confirmationCode: code });
        try { await autoSignIn(); } catch { /* best-effort */ }
        setDir('fwd'); setStep(2);
      } catch (err) { setError(getFriendlyError(err)); }
      finally { setLoading(false); }

    } else if (step < STEPS.length - 1) {
      setDir('fwd'); setStep(s => s + 1);
    } else {
      done();
    }
  };

  const goPrev = () => {
    if (step === 0) { back(); return; }
    setDir('back'); setStep(s => s - 1);
  };

  const currentSpecs = SPECS[fd.tipoPro] ?? SPECS.medico;

  return (
    <>
      <div className="auth-form-top">
        <span className="crumb">Profesional · <b>{STEPS[step]}</b></span>
        <span style={{fontSize:13,color:'var(--ink-3)'}}>Paso <b style={{color:'var(--ink)'}}>{step+1}</b> de {STEPS.length}</span>
      </div>
      <div className="auth-form-body">
        <div className="auth-form-container wide">
          <Stepper steps={STEPS} current={step}/>

          <div key={`pro-${step}-${dir}`} className={dir === 'fwd' ? 'step-fwd' : 'step-back'}>

            {step === 0 && (
              <>
                <h1 className="auth-form-title">Crea tu cuenta <em>profesional</em></h1>
                <p className="auth-form-sub">Tu correo será tu identificador principal. Recomendamos uno institucional.</p>
                <button className="oauth" style={{marginBottom:14}}
                  onClick={() => signInWithRedirect({ provider: 'Google' })} disabled={loading}>
                  <span className="glyph" style={{fontSize:17,fontWeight:700,color:'#4285F4'}}>G</span>
                  Continuar con Google
                </button>
                <div className="divider-or">o con tu correo</div>
                <div className="field" style={{marginBottom:12}}>
                  <label className="field-label">Correo profesional</label>
                  <input type="email" value={fd.email} onChange={e => upd('email',e.target.value)}
                    placeholder="tu@institucion.pe" disabled={loading}/>
                </div>
                <div className="row" style={{gap:12,alignItems:'flex-start'}}>
                  <div style={{flex:1}}>
                    <PwField value={fd.pw} onChange={e => upd('pw',e.target.value)}
                      label="Contraseña" hint="mín. 8 caracteres" disabled={loading}/>
                    <PasswordStrength pw={fd.pw}/>
                  </div>
                  <div style={{flex:1}}>
                    <PwField value={fd.pwConf} onChange={e => upd('pwConf',e.target.value)}
                      label="Confirmar contraseña" disabled={loading}/>
                  </div>
                </div>
                <ErrorMsg msg={error}/>
                {existsBox && (
                  <div className="exists-box">
                    <div className="exists-box-title">Ya existe una cuenta con este correo</div>
                    <div className="exists-box-sub">
                      Si aún no la verificaste, puedes ingresar el código que recibiste o solicitar uno nuevo.
                    </div>
                    <div className="exists-box-btns">
                      <button className="btn accent sm" onClick={() => { setExistsBox(false); setDir('fwd'); setStep(1); }}>
                        Tengo el código
                      </button>
                      <button className="btn sm" onClick={handleExistsResend} disabled={resendLoading}>
                        {resendLoading ? 'Enviando…' : 'Enviar nuevo código'}
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {step === 1 && (
              <>
                <h1 className="auth-form-title">Verifica tu <em>correo</em></h1>
                <OtpBanner email={fd.email}/>
                <OtpInputs
                  otp={fd.otp}
                  onChange={(i, val) => {
                    const next = [...fd.otp]; next[i] = val.slice(-1);
                    upd('otp', next);
                    if (val && i < 5) document.getElementById(`otp-${i+1}`)?.focus();
                  }}
                  disabled={loading}
                />
                <div style={{textAlign:'center',fontSize:12.5,color:'var(--ink-3)',marginBottom:18}}>
                  ¿No lo recibiste?{' '}
                  <button onClick={handleResend} disabled={resendLoading || loading}
                    style={{background:'none',border:'none',color:'var(--accent)',cursor:'pointer',
                      textDecoration:'underline',fontSize:12.5,padding:0,fontFamily:'inherit'}}>
                    {resendLoading ? 'Enviando…' : 'Reenviar código'}
                  </button>
                </div>
                <ErrorMsg msg={error}/>
              </>
            )}

            {step === 2 && (
              <>
                <h1 className="auth-form-title">Datos <em>personales</em></h1>
                <p className="auth-form-sub">Verificamos tu identidad contra RENIEC y SUSALUD para proteger a los pacientes.</p>
                <div className="row" style={{gap:12}}>
                  <div className="field" style={{flex:1}}><label className="field-label">Nombres</label>
                    <input type="text" value={fd.nombre} onChange={e => upd('nombre',e.target.value)}/></div>
                  <div className="field" style={{flex:1}}><label className="field-label">Apellidos</label>
                    <input type="text" value={fd.apellidos} onChange={e => upd('apellidos',e.target.value)}/></div>
                </div>
                <div className="row" style={{gap:12,marginTop:12}}>
                  <div className="field" style={{flex:1}}><label className="field-label">DNI</label>
                    <input type="text" value={fd.dni} onChange={e => upd('dni',e.target.value)} maxLength={8}/></div>
                  <div className="field" style={{flex:1}}><label className="field-label">Fecha de nacimiento</label>
                    <input type="date" value={fd.fechaNac} onChange={e => upd('fechaNac',e.target.value)}/></div>
                </div>
                <div className="row" style={{gap:12,marginTop:12}}>
                  <div className="field with-pre" style={{flex:1}}>
                    <label className="field-label">Teléfono profesional</label>
                    <span className="pre">+51</span>
                    <input type="text" value={fd.telefono} onChange={e => upd('telefono',e.target.value)} maxLength={9}/>
                  </div>
                  <div className="field" style={{flex:1}}><label className="field-label">Ciudad</label>
                    <select value={fd.ciudad} onChange={e => upd('ciudad',e.target.value)}>
                      <option value="lima">Lima</option><option value="arequipa">Arequipa</option><option value="cusco">Cusco</option>
                    </select></div>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h1 className="auth-form-title">Tus <em>credenciales</em> profesionales</h1>
                <p className="auth-form-sub">Validamos tu colegiatura ante SUSALUD. Sin esto no podrás recibir pacientes.</p>

                <div className="section-h" style={{marginTop:0}}>Tipo de profesional</div>
                <div style={{display:'flex',gap:8,marginBottom:18}}>
                  {(['medico','enfermero','psicologo']).map(k => (
                    <button key={k}
                      className={`chip ${fd.tipoPro===k?'on':''}`}
                      style={{flex:1,justifyContent:'center',padding:'10px 8px'}}
                      onClick={() => { upd('tipoPro',k); upd('especialidad', SPECS[k][0].k); }}>
                      {TIPO_LABELS[k]}
                    </button>
                  ))}
                </div>

                <div className="row" style={{gap:12,marginBottom:18}}>
                  <div className="field" style={{flex:1}}>
                    <label className="field-label">N° de colegiatura · {COLEGIOS[fd.tipoPro]}</label>
                    <input type="text" value={fd.colegiatura}
                      onChange={e => upd('colegiatura',e.target.value)}
                      placeholder={`${COLEGIOS[fd.tipoPro]} 00000`}/>
                  </div>
                </div>

                <div className="section-h" style={{marginTop:0}}>Especialidad principal</div>
                <div className="section-sub">Selecciona la más representativa de tu práctica.</div>
                <div className="spec-grid">
                  {currentSpecs.map(s => (
                    <button key={s.k} className={`spec-card ${fd.especialidad===s.k?'on':''}`}
                      onClick={() => upd('especialidad',s.k)}>
                      <div className="sl">{s.l}</div><div className="ss">{s.s}</div>
                    </button>
                  ))}
                </div>
                <div className="row" style={{gap:12,marginTop:18}}>
                  <div className="field" style={{flex:1}}><label className="field-label">Años de servicio</label>
                    <input type="text" value={fd.añosServicio} onChange={e => upd('añosServicio',e.target.value)}/></div>
                  <div className="field" style={{flex:2}}><label className="field-label">Universidad de pregrado</label>
                    <input type="text" value={fd.universidad} onChange={e => upd('universidad',e.target.value)}/></div>
                  <div className="field" style={{flex:1}}><label className="field-label">Año de egreso</label>
                    <input type="text" value={fd.añoEgreso} onChange={e => upd('añoEgreso',e.target.value)}/></div>
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <h1 className="auth-form-title">Tu <em>práctica</em> en SynapCare</h1>
                <p className="auth-form-sub">Define cómo, cuándo y a qué tarifa atiendes. Puedes modificarlo en cualquier momento.</p>
                <div className="section-h" style={{marginTop:0}}>Modalidades de atención</div>
                <div style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:20}}>
                  {[{k:'video',l:'Videoconsulta'},{k:'async',l:'Chat asíncrono'},{k:'phone',l:'Teléfono'},{k:'inperson',l:'Presencial'}].map(m => (
                    <span key={m.k} className={`chip ${fd.modalities.includes(m.k)?'on':''}`}
                      onClick={() => tog(fd.modalities,'modalities',m.k)}>
                      {fd.modalities.includes(m.k) && <Ico.Check width="10" height="10"/>} {m.l}
                    </span>
                  ))}
                </div>
                <div className="section-h">Tarifa por sesión</div>
                <div style={{padding:'14px 18px',background:'var(--bg-2)',borderRadius:12,marginBottom:20}}>
                  <div className="between" style={{marginBottom:10}}>
                    <span style={{fontSize:13,color:'var(--ink-3)'}}>Por consulta estándar (45 min)</span>
                    <span style={{fontFamily:'var(--display)',fontSize:34,color:'var(--accent)'}}>S/ {fd.fee}</span>
                  </div>
                  <input type="range" min="40" max="200" step="5" value={fd.fee}
                    onChange={e => upd('fee',+e.target.value)}
                    style={{width:'100%',accentColor:'var(--ink)',height:4}}/>
                  <div style={{display:'flex',justifyContent:'space-between',fontFamily:'var(--mono)',fontSize:10.5,color:'var(--muted)',marginTop:6}}>
                    <span>S/ 40</span><span style={{fontSize:11,color:'var(--ink-3)'}}>Comisión SynapCare: 8%</span><span>S/ 200</span>
                  </div>
                </div>
                <div className="section-h">Idiomas</div>
                <div style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:18}}>
                  {['Español','Quechua','Aymara','Inglés','Portugués'].map(l => (
                    <span key={l} className={`chip ${fd.langs.includes(l)?'on':''}`}
                      onClick={() => tog(fd.langs,'langs',l)}>
                      {fd.langs.includes(l) && <Ico.Check width="10" height="10"/>} {l}
                    </span>
                  ))}
                </div>
                <div className="field">
                  <label className="field-label">Biografía profesional <span className="hint">visible a pacientes</span></label>
                  <textarea rows="3" value={fd.bio} onChange={e => upd('bio',e.target.value)}
                    placeholder="Especialista en… con X años de experiencia."/>
                </div>
              </>
            )}

            {step === 5 && (
              <>
                <h1 className="auth-form-title">Sube tu <em>documentación</em></h1>
                <p className="auth-form-sub">Archivos cifrados en S3 con KMS. Solo revisados por nuestro equipo de verificación.</p>
                <div className="upload-grid">
                  {[
                    {k:'title',l:'Título profesional',s:'PDF o JPG · obligatorio'},
                    {k:'cmp',l:`Carné ${COLEGIOS[fd.tipoPro]}`,s:'obligatorio'},
                    {k:'spec',l:'Certificado de especialidad',s:'Si aplica'},
                    {k:'cv',l:'CV profesional',s:'Opcional · PDF'},
                  ].map(d => {
                    const up = fd.uploaded.includes(d.k);
                    return (
                      <div key={d.k} className={`upload ${up?'uploaded':''}`}
                        onClick={() => upd('uploaded', up ? fd.uploaded.filter(x=>x!==d.k) : [...fd.uploaded,d.k])}>
                        <div className="row-inline">
                          <div className="iconbox">{up ? <Ico.Check width="16" height="16"/> : <Ico.Doc/>}</div>
                          <div><div className="ul">{d.l}</div><div className="us">{up?'archivo subido':d.s}</div></div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="section-h" style={{marginTop:22}}>Método de cobro</div>
                <div className="pay-methods">
                  {[{k:'transferencia',icon:'🏦',l:'Transferencia'},{k:'yape',icon:'💜',l:'Yape'},{k:'plin',icon:'💙',l:'Plin'}].map(m => (
                    <button key={m.k} className={`pay-method ${fd.payMethod===m.k?'on':''}`}
                      onClick={() => upd('payMethod',m.k)}>
                      <span className="pm-icon">{m.icon}</span>{m.l}
                    </button>
                  ))}
                </div>

                {fd.payMethod === 'transferencia' && (
                  <div className="row" style={{gap:12}}>
                    <div className="field" style={{flex:1}}>
                      <label className="field-label">Banco</label>
                      <select value={fd.payBank} onChange={e => upd('payBank',e.target.value)}>
                        {['BCP','BBVA','Interbank','Scotiabank','BanBif'].map(b => <option key={b}>{b}</option>)}
                      </select>
                    </div>
                    <div className="field" style={{flex:2}}>
                      <label className="field-label">CCI · 20 dígitos</label>
                      <input type="text" value={fd.payCCI} onChange={e => upd('payCCI',e.target.value)}
                        placeholder="00219400000000000000" maxLength={20}/>
                    </div>
                  </div>
                )}

                {(fd.payMethod === 'yape' || fd.payMethod === 'plin') && (
                  <div className="field with-pre">
                    <label className="field-label">Número vinculado a {fd.payMethod === 'yape' ? 'Yape' : 'Plin'}</label>
                    <span className="pre">+51</span>
                    <input type="text" value={fd.payPhone} onChange={e => upd('payPhone',e.target.value)}
                      placeholder="9XX XXX XXX" maxLength={9}/>
                  </div>
                )}

                <div className="field" style={{marginTop:12}}>
                  <label className="field-label">Nombre completo del titular</label>
                  <input type="text" value={fd.payName} onChange={e => upd('payName',e.target.value)}
                    placeholder="Como figura en la cuenta"/>
                </div>

                <div className="info-box amber" style={{marginTop:14}}>
                  <b style={{color:'var(--amber-ink)'}}>Tiempo de verificación:</b>&nbsp;
                  <span style={{fontSize:12.5,color:'var(--amber-ink)'}}>24 a 72 horas hábiles. Te notificaremos por correo cuando tu cuenta esté aprobada.</span>
                </div>
              </>
            )}

            {step === 6 && (
              <>
                <h1 className="auth-form-title">Revisa antes de <em>enviar</em></h1>
                <p className="auth-form-sub">Confirma que todos los datos son correctos.</p>
                {[
                  {t:'01 · Identidad',     st:2, items:[['Nombre',`${fd.nombre} ${fd.apellidos}`],['DNI',fd.dni||'—'],['Correo',fd.email]]},
                  {t:'02 · Credenciales',  st:3, items:[['Tipo',TIPO_LABELS[fd.tipoPro]],[`${COLEGIOS[fd.tipoPro]}`,fd.colegiatura||'—'],['Especialidad',currentSpecs.find(s=>s.k===fd.especialidad)?.l||'—']]},
                  {t:'03 · Práctica',      st:4, items:[['Modalidades',fd.modalities.join(' · ')],['Tarifa',`S/ ${fd.fee} por sesión`],['Idiomas',fd.langs.join(' · ')]]},
                  {t:'04 · Pago',          st:5, items:[['Método',fd.payMethod==='transferencia'?`Transferencia · ${fd.payBank}`:fd.payMethod==='yape'?'Yape':'Plin'],['Titular',fd.payName||'—']]},
                ].map((b,i) => (
                  <div key={i} className="review-block">
                    <div className="review-h">
                      <span className="rl">{b.t}</span>
                      <span className="ra" onClick={() => { setDir('back'); setStep(b.st); }}>Editar</span>
                    </div>
                    <div className="kv" style={{fontSize:13.5}}>
                      {b.items.map(([k,v],j) => <span key={j} style={{display:'contents'}}><dt>{k}</dt><dd>{v}</dd></span>)}
                    </div>
                  </div>
                ))}
                <label className={`check ${fd.terms?'checked':''}`} onClick={() => upd('terms',!fd.terms)} style={{marginTop:18}}>
                  <span className="box">{fd.terms && <Ico.Check width="11" height="11"/>}</span>
                  <span>Declaro bajo juramento que la información es verdadera. Acepto los <a href="#">Términos para profesionales</a> y la <a href="#">Política de datos clínicos</a>.</span>
                </label>
              </>
            )}

          </div>{/* step-anim wrapper */}

          <div className="wizard-foot">
            <button className="btn" onClick={goPrev} disabled={loading}>
              <Ico.Back width="14" height="14"/> {step===0?'Cambiar rol':'Atrás'}
            </button>
            <span className="mono" style={{fontSize:11,color:'var(--muted)'}}>{step+1} / {STEPS.length}</span>
            <button className="btn accent" onClick={goNext}
              disabled={loading || (step===STEPS.length-1 && !fd.terms)}>
              {loading ? 'Procesando…' : step===STEPS.length-1 ? 'Enviar para verificación' : 'Continuar'}
              {' '}<Ico.Arrow className="arrow" width="14" height="14"/>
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
        <span className="link" style={{cursor:'pointer'}} onClick={onStart}><b style={{color:'var(--accent)'}}>Ir a la plataforma</b></span>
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
              {role==='patient' ? <>¡Bienvenida a <em>SynapCare</em>!</> : <>Cuenta enviada para <em>verificación</em></>}
            </h1>
            <p className="auth-form-sub" style={{maxWidth:'46ch',margin:'0 auto 28px'}}>
              {role==='patient'
                ? 'Tu cuenta está activa. Vamos a comenzar con un breve análisis con Synap para conectarte con el profesional adecuado.'
                : 'Hemos recibido tu documentación. Nuestro equipo verificará tu colegiatura en las próximas 24 a 72 horas hábiles.'}
            </p>
            <div style={{padding:18,background:'var(--bg-2)',borderRadius:12,textAlign:'left',margin:'0 auto 24px',maxWidth:400}}>
              <div className="auth-eyebrow" style={{marginBottom:10}}>Próximos pasos</div>
              {(role==='patient'
                ? ['Hablar con Synap sobre cómo te sientes','Recibir profesionales compatibles','Agendar tu primera videoconsulta']
                : ['Esperar la validación de credenciales','Configurar tu disponibilidad horaria','Recibir tus primeros pacientes vía matching']
              ).map((t,i) => (
                <div key={i} style={{display:'flex',gap:10,padding:'8px 0',alignItems:'center',borderBottom:i<2?'1px dashed var(--line)':'none'}}>
                  <div style={{width:22,height:22,borderRadius:99,background:'var(--card)',border:'1px solid var(--line)',display:'grid',placeItems:'center',fontFamily:'var(--mono)',fontSize:10.5,fontWeight:600,color:'var(--ink-3)',flexShrink:0}}>{i+1}</div>
                  <span style={{fontSize:13.5}}>{t}</span>
                </div>
              ))}
            </div>
            <button className="btn accent" style={{padding:'13px 24px'}} onClick={onStart}>
              {role==='patient' ? 'Ir a la plataforma' : 'Ir a mi panel'} <Ico.Arrow className="arrow" width="14" height="14"/>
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
  const [phase, setPhase] = useState('login');
  const [role,  setRole]  = useState(null);

  const goApp = () => navigate('/app/users');

  return (
    <div className="auth-shell">
      <BrandPane phase={phase}/>
      <div className="auth-form-pane">
        <div key={phase} className="phase-in" style={{display:'flex',flexDirection:'column',flex:1,minHeight:0}}>
          {phase === 'login'   && <Login goRegister={() => setPhase('role')} goApp={goApp}/>}
          {phase === 'role'    && <RoleSelect onPick={r => { setRole(r); setPhase(r); }} goLogin={() => setPhase('login')}/>}
          {phase === 'patient' && <PatientRegister back={() => setPhase('role')} done={() => setPhase('success')}/>}
          {phase === 'pro'     && <ProRegister     back={() => setPhase('role')} done={() => setPhase('success')}/>}
          {phase === 'success' && <SuccessScreen   role={role} onStart={goApp}/>}
        </div>
      </div>
    </div>
  );
}
