import { useEffect } from 'react'
import { Compass, Radio, PlusCircle, MessageCircle, User, Bookmark, Settings as Cog, ArrowLeft, FlaskConical, CheckCircle2 } from 'lucide-react'
import { useApp } from './store.jsx'
import { PEOPLE, DECK_PEOPLE } from './data.js'
import { Avatar, Wordmark, Btn } from './ui.jsx'
import { Welcome, SignUp, SignIn, Onboarding } from './Onboarding.jsx'
import Discover from './Discover.jsx'
import SwipeDiscover from './Swipe.jsx'
import People, { MatchOverlay } from './People.jsx'
import { SessionView } from './Sessions.jsx'
import ImDown, { BroadcastCard } from './ImDown.jsx'
import Create, { Host } from './Create.jsx'
import Connect from './Connect.jsx'
import { Saved, Profile, Settings, Notifications } from './Account.jsx'
import SafetySheet from './Safety.jsx'
import Lab from './Lab.jsx'

const NAV = [['discover', 'Discover', Compass], ['imdown', "I'm Down", Radio], ['create', 'Create', PlusCircle], ['connect', 'Connect', MessageCircle], ['profile', 'Profile', User]]
const ACTIVE = { discover: 'discover', swipe: 'discover', session: 'discover', notifications: 'discover', imdown: 'imdown', create: 'create', host: 'create', connect: 'connect', chat: 'connect', people: 'connect', profile: 'profile', settings: 'settings', saved: 'saved' }
const ONBOARD = ['setup', 'interests', 'social', 'location', 'done']

function RightPanel({ name }) {
  const { broadcasts, go, sessions, joins } = useApp()
  const upcoming = sessions.filter((s) => joins[s.id] === 'joined')
  return (
    <aside className="rightpanel" aria-label="Context">
      <div className="card pad-s col">
        <div className="row between"><h3 style={{ fontSize: 16 }}>Suggested people</h3><button className="link" onClick={() => go('/people')}>See all</button></div>
        {DECK_PEOPLE.slice(0, 3).map((id) => <button key={id} className="row" style={{ textAlign: 'left' }} onClick={() => go('/people')}><Avatar id={id} size={40} /><div className="grow"><b className="small">{PEOPLE[id].display}, {PEOPLE[id].age}</b><div className="xs muted">{PEOPLE[id].area} · {PEOPLE[id].interests[0]}</div></div></button>)}
      </div>
      {name !== 'imdown' && <div className="card pad-s col"><div className="row between"><h3 style={{ fontSize: 16 }}>Who's down</h3><button className="link" onClick={() => go('/imdown')}>Open</button></div>
        {broadcasts.slice(0, 2).map((b) => <div key={b.id} className="small"><b>{PEOPLE[b.who].display}</b> is down for {b.activity.toLowerCase()} <span className="muted">· {b.area}</span></div>)}</div>}
      <div className="card pad-s col"><h3 style={{ fontSize: 16 }}>Upcoming plans</h3>
        {upcoming.length ? upcoming.map((s) => <button key={s.id} className="small" style={{ textAlign: 'left' }} onClick={() => go('/session/' + s.id)}><b>{s.title}</b><div className="xs muted">{s.time} · {s.area}</div></button>) : <p className="small muted">Nothing yet. Join a session and it shows up here.</p>}</div>
    </aside>
  )
}

function Shell({ r, children }) {
  const { go, toast, notifs } = useApp()
  const act = ACTIVE[r.name]
  const right = r.name === 'discover' || r.name === 'imdown'
  return (
    <div className="shell">
      <nav className="sidebar" aria-label="Primary">
        <div className="wordmark" role="img" aria-label="Mzinger">MZ<b>I</b>NGER</div>
        {NAV.map(([k, l, I]) => <button key={k} className={`nav-item ${act === k ? 'active' : ''}`} aria-current={act === k ? 'page' : undefined} onClick={() => go('/' + k)}><I size={22} />{l}</button>)}
        <div className="nav-sep" />
        <button className={`nav-item ${act === 'saved' ? 'active' : ''}`} onClick={() => go('/saved')}><Bookmark size={22} />Saved Sessions</button>
        <button className={`nav-item ${act === 'settings' ? 'active' : ''}`} onClick={() => go('/settings')}><Cog size={22} />Settings</button>
        <div style={{ flex: 1 }} />
        <button className="nav-item" onClick={() => go('/lab')}><FlaskConical size={22} />Design lab</button>
      </nav>
      <div className={`stage ${right ? 'with-right' : ''}`}>
        <main className="main">{children}</main>
        {right && <RightPanel name={r.name} />}
      </div>
      <nav className="bottomnav" aria-label="Primary">
        {NAV.map(([k, l, I]) => <button key={k} className={`bn ${act === k ? 'active' : ''}`} aria-current={act === k ? 'page' : undefined} onClick={() => go('/' + k)}>{k === 'create' ? <span className="icon-btn fab-create"><I size={26} /></span> : <I size={24} />}{l}</button>)}
      </nav>
    </div>
  )
}

function SessionPage({ id }) {
  const { go } = useApp()
  return (
    <>
      <button className="btn btn-ghost" style={{ marginBottom: 12, paddingLeft: 0 }} onClick={() => (history.length > 1 ? history.back() : go('/discover'))}><ArrowLeft size={20} />Back</button>
      <SessionView id={id} />
    </>
  )
}

export default function App() {
  const { route: r, toast, match } = useApp()
  useEffect(() => { window.scrollTo(0, 0) }, [r.path])
  let body
  if (r.name === 'welcome') return <Welcome />
  if (r.name === 'signup') return <SignUp />
  if (r.name === 'signin') return <SignIn />
  if (ONBOARD.includes(r.name)) return <Onboarding step={r.name} />
  if (r.name === 'lab') return <Lab />
  switch (r.name) {
    case 'discover': body = <Discover />; break
    case 'swipe': body = <SwipeDiscover />; break
    case 'people': body = <People />; break
    case 'session': body = <SessionPage id={r.id} key={r.id} />; break
    case 'imdown': body = <ImDown />; break
    case 'create': body = <Create />; break
    case 'host': body = <Host />; break
    case 'connect': body = <Connect />; break
    case 'chat': body = <Connect chatId={r.id} />; break
    case 'saved': body = <Saved />; break
    case 'profile': body = <Profile />; break
    case 'settings': body = <Settings />; break
    case 'notifications': body = <Notifications />; break
    default: body = <Discover />
  }
  return (
    <>
      <Shell r={r}>{body}</Shell>
      <SafetySheet />
      <MatchOverlay />
      {toast && <div className="toast" role="status"><CheckCircle2 size={18} />{toast}</div>}
    </>
  )
}
