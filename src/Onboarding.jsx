import { useState } from 'react'
import { Eye, EyeOff, ArrowLeft, Camera, MapPin, Users, Compass, UsersRound, Home, Sparkles, Crosshair, CheckCircle2 } from 'lucide-react'
import { useApp } from './store.jsx'
import { AREAS, CATEGORIES, IMG } from './data.js'
import { Avatar, Btn, CAT_ICON, Chip, Wordmark } from './ui.jsx'

const ORDER = ['setup', 'interests', 'social', 'location', 'done']

function Frame({ children, art, back, step }) {
  const { go } = useApp()
  return (
    <div className={`auth ${art ? '' : 'compact'}`}>
      {art ? art : <div className="auth-art" style={{ background: 'linear-gradient(160deg,#3a2a66,#17131F)' }}><div className="welcome"><Wordmark /><h2 className="display" style={{ fontSize: 36, marginTop: 12 }}>Your people.<br />Your plans.<br />Your sherehe.</h2></div></div>}
      <div className="auth-form wide">
        <div className="row between"><div className="row">{back && <button className="icon-btn" aria-label="Back" onClick={() => go(back)}><ArrowLeft size={20} /></button>}<span className="show-m"><Wordmark /></span></div>
          {step != null && <span className="small muted">Step {step} of 5</span>}</div>
        {step != null && <div className="progress" aria-hidden>{[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= step ? 'on' : ''} />)}</div>}
        {children}
      </div>
    </div>
  )
}

export function Welcome() {
  const { go } = useApp()
  const art = (
    <div className="auth-art" style={{ backgroundImage: `url(${IMG.hero})` }}>
      <div className="welcome col"><Wordmark /><div className="tag lime" style={{ alignSelf: 'flex-start' }}>Kenya · 18+</div></div>
    </div>
  )
  return (
    <div className="auth">
      {art}
      <div className="auth-form welcome">
        <span className="small muted show-m" />
        <p className="display" style={{ color: 'var(--lime)', letterSpacing: '.04em' }}>YOUR PEOPLE. YOUR PLANS. YOUR SHEREHE.</p>
        <h1 className="display">Life happens outside the group chat.</h1>
        <p className="muted" style={{ fontSize: 18 }}>Find your people. Discover what's happening. Make plans worth leaving the house for.</p>
        <div className="col" style={{ marginTop: 8 }}>
          <Btn className="btn-lg" onClick={() => go('/signup')}>Get Started</Btn>
          <Btn variant="secondary" className="btn-lg" onClick={() => go('/signin')}>I already have an account</Btn>
        </div>
        <p className="xs muted">By continuing you confirm you are 18 or older.</p>
      </div>
    </div>
  )
}

function Pass({ id = 'pw', value, onChange }) {
  const [show, setShow] = useState(false)
  return (
    <div className="input-wrap"><input id={id} className="input" type={show ? 'text' : 'password'} autoComplete="current-password" value={value} onChange={onChange} style={{ paddingRight: 52 }} />
      <button type="button" className="icon-btn icon-end" style={{ border: 0, background: 'transparent', width: 40, height: 40 }} aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
  )
}

export function SignUp() {
  const { go, setProfile, profile } = useApp()
  const [f, setF] = useState({ name: '', email: '', pw: '', dob: '', terms: false })
  const [e, setE] = useState({})
  const [busy, setBusy] = useState(false)
  const age = (d) => d && Math.floor((Date.now() - new Date(d)) / 31557600000)
  const submit = (ev) => {
    ev.preventDefault()
    const n = {}
    if (f.name.trim().length < 2) n.name = 'Enter your full name'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) n.email = 'Enter a valid email address'
    if (f.pw.length < 8) n.pw = 'Use at least 8 characters'
    if (!f.dob) n.dob = 'Enter your date of birth'; else if (age(f.dob) < 18) n.dob = 'Mzinger is for adults aged 18 and above'
    if (!f.terms) n.terms = 'Please accept the terms to continue'
    setE(n)
    if (Object.keys(n).length) return
    setBusy(true)
    setTimeout(() => { setProfile({ ...profile, name: f.name, display: f.name.split(' ')[0], age: age(f.dob) }); go('/setup') }, 700)
  }
  const bad = (k) => ({ 'aria-invalid': !!e[k], style: e[k] ? { borderColor: 'var(--err)' } : undefined })
  return (
    <Frame back="/welcome">
      <h1 className="display" style={{ fontSize: 34 }}>Create your account</h1>
      <p className="muted">Takes about a minute. You must be 18 or older.</p>
      <form className="col" onSubmit={submit} noValidate>
        <div className="field"><label htmlFor="fn">Full name</label><input id="fn" className="input" autoComplete="name" value={f.name} onChange={(x) => setF({ ...f, name: x.target.value })} {...bad('name')} />{e.name && <span className="err-text">{e.name}</span>}</div>
        <div className="field"><label htmlFor="em">Email address</label><input id="em" type="email" className="input" autoComplete="email" value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} {...bad('email')} />{e.email && <span className="err-text">{e.email}</span>}</div>
        <div className="field"><label htmlFor="pw">Password</label><Pass value={f.pw} onChange={(x) => setF({ ...f, pw: x.target.value })} />{e.pw && <span className="err-text">{e.pw}</span>}</div>
        <div className="field"><label htmlFor="dob">Date of birth</label><input id="dob" type="date" className="input" value={f.dob} onChange={(x) => setF({ ...f, dob: x.target.value })} {...bad('dob')} /><span className="xs muted">Only your age is shown to others, never your birth date.</span>{e.dob && <span className="err-text">{e.dob}</span>}</div>
        <label className="row small" style={{ alignItems: 'flex-start' }}><input type="checkbox" checked={f.terms} onChange={(x) => setF({ ...f, terms: x.target.checked })} style={{ width: 20, height: 20, accentColor: '#A7F04B', marginTop: 2 }} /><span>I am 18 or older and agree to the <u>Terms</u> and <u>Privacy Policy</u>.</span></label>
        {e.terms && <span className="err-text">{e.terms}</span>}
        <Btn className="btn-lg" type="submit" disabled={busy}>{busy ? 'Creating account...' : 'Continue'}</Btn>
      </form>
      <p className="center muted">Already have an account? <button className="link" onClick={() => go('/signin')}>Sign in</button></p>
    </Frame>
  )
}

export function SignIn() {
  const { go } = useApp()
  const [f, setF] = useState({ email: '', pw: '' })
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = (ev) => {
    ev.preventDefault()
    if (!f.email || !f.pw) return setErr('Enter your email and password.')
    setErr(''); setBusy(true)
    setTimeout(() => go('/discover'), 700)
  }
  return (
    <Frame back="/welcome">
      <h1 className="display" style={{ fontSize: 34 }}>Welcome back</h1>
      <p className="muted">Sign in to see what's happening.</p>
      <form className="col" onSubmit={submit} noValidate>
        <div className="field"><label htmlFor="se">Email</label><input id="se" type="email" className="input" autoComplete="email" value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} /></div>
        <div className="field"><label htmlFor="pw">Password</label><Pass value={f.pw} onChange={(x) => setF({ ...f, pw: x.target.value })} /></div>
        {err && <span className="err-text" role="alert">{err}</span>}
        <button type="button" className="link" style={{ alignSelf: 'flex-start' }} onClick={() => setErr('Password reset is simulated in this prototype.')}>Forgot password?</button>
        <Btn className="btn-lg" type="submit" disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</Btn>
      </form>
      <p className="center muted">New here? <button className="link" onClick={() => go('/signup')}>Create account</button></p>
    </Frame>
  )
}

export function Onboarding({ step }) {
  const { go, profile, setProfile, prefs, setPrefs } = useApp()
  const i = ORDER.indexOf(step)
  const next = () => go('/' + ORDER[i + 1])
  const skip = <button className="link" onClick={next}>Skip for now</button>
  const [bio, setBio] = useState('')
  const [name, setName] = useState(profile.display)
  const toggle = (k, v) => setPrefs({ ...prefs, [k]: prefs[k].includes(v) ? prefs[k].filter((x) => x !== v) : [...prefs[k], v] })
  const [gps, setGps] = useState(false)

  if (step === 'setup') return (
    <Frame back="/signup" step={1}>
      <h1 className="display" style={{ fontSize: 32 }}>Make it yours</h1><p className="muted">Everything here is optional. You can change it later.</p>
      <div className="row"><div style={{ position: 'relative' }}><Avatar id="me" size={88} /><span className="icon-btn" style={{ position: 'absolute', right: -6, bottom: -6, width: 34, height: 34, background: 'var(--lime)', color: '#17131F' }}><Camera size={16} /></span></div><span className="small muted">Add a clear photo of your face. It helps people trust you.</span></div>
      <div className="field"><label htmlFor="dn">Display name</label><input id="dn" className="input" value={name} onChange={(e) => setName(e.target.value)} /></div>
      <div className="field"><label htmlFor="bio">Short bio</label><textarea id="bio" className="input" maxLength={160} placeholder="Gamer, mishkaki loyalist and weekend explorer" value={bio} onChange={(e) => setBio(e.target.value)} /><span className="xs muted">{bio.length}/160</span></div>
      <div className="field"><label htmlFor="ar">General location</label><select id="ar" className="input" value={prefs.location} onChange={(e) => setPrefs({ ...prefs, location: e.target.value })}>{AREAS.map((a) => <option key={a}>{a}</option>)}</select></div>
      <Btn className="btn-lg" onClick={() => { setProfile({ ...profile, display: name || profile.display, bio: bio || profile.bio }); next() }}>Continue</Btn>{skip}
    </Frame>
  )
  if (step === 'interests') return (
    <Frame back="/setup" step={2}>
      <h1 className="display" style={{ fontSize: 32 }}>What are you into?</h1><p className="muted">Pick a few. We use them to suggest sessions and people.</p>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(140px,1fr))', gap: 10 }}>
        {CATEGORIES.map((c) => { const I = CAT_ICON[c.id]; const on = prefs.interests.includes(c.id); return <button key={c.id} aria-pressed={on} className={`opt ${on ? 'on' : ''}`} onClick={() => toggle('interests', c.id)}><I size={20} color={on ? 'var(--lime)' : 'var(--muted)'} /><b className="small">{c.id}</b></button> })}
      </div>
      <Btn className="btn-lg" disabled={!prefs.interests.length} onClick={() => { setProfile({ ...profile, interests: prefs.interests }); next() }}>Continue ({prefs.interests.length} selected)</Btn>
    </Frame>
  )
  if (step === 'social') return (
    <Frame back="/interests" step={3}>
      <h1 className="display" style={{ fontSize: 32 }}>What brings you here?</h1><p className="muted">Choose all that apply.</p>
      <div className="col">{[['people', Users, 'Finding people to hang out with'], ['activities', Compass, 'Discovering activities'], ['groups', UsersRound, 'Joining group sessions'], ['host', Home, 'Hosting gatherings'], ['similar', Sparkles, 'Meeting people with similar interests']].map(([k, I, t]) => { const on = prefs.intents.includes(k); return <button key={k} aria-pressed={on} className={`opt ${on ? 'on' : ''}`} onClick={() => toggle('intents', k)}><span className="ico"><I size={20} /></span><b>{t}</b></button> })}</div>
      <Btn className="btn-lg" disabled={!prefs.intents.length} onClick={next}>Continue</Btn>
    </Frame>
  )
  if (step === 'location') return (
    <Frame back="/social" step={4}>
      <h1 className="display" style={{ fontSize: 32 }}>Where are you?</h1><p className="muted">We use your area to show nearby plans.</p>
      <button className={`opt ${gps ? 'on' : ''}`} aria-pressed={gps} onClick={() => setGps(!gps)}><span className="ico"><Crosshair size={20} /></span><span><b>Enable location discovery</b><span className="small muted" style={{ display: 'block' }}>Used to find nearby sessions.</span></span></button>
      <div className="field"><label htmlFor="ar2">Or choose a town or neighbourhood</label><select id="ar2" className="input" value={prefs.location} onChange={(e) => setPrefs({ ...prefs, location: e.target.value })}>{AREAS.map((a) => <option key={a}>{a}</option>)}</select></div>
      <div className="notice info"><MapPin size={18} style={{ flex: 'none' }} /><span>Others only ever see your general area. Your exact GPS location is never shown. You can change this anytime in Settings.</span></div>
      <Btn className="btn-lg" onClick={next}>Continue</Btn>{skip}
    </Frame>
  )
  return (
    <Frame step={5}>
      <div className="success" style={{ alignItems: 'flex-start', textAlign: 'left', padding: 0 }}>
        <div className="big"><CheckCircle2 size={44} /></div>
        <h1 className="display" style={{ fontSize: 38 }}>You're in. Let's find your people.</h1>
        <p className="muted" style={{ fontSize: 17 }}>Your profile is ready. Remember: meet in public places first and trust your gut.</p>
        <Btn className="btn-lg btn-block" onClick={() => go('/discover')}>Explore Mzinger</Btn>
      </div>
    </Frame>
  )
}
