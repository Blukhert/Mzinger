import { useState } from 'react'
import { ArrowLeft, Inbox, WifiOff, AlertTriangle, Ban, XCircle, Clock, CheckCircle2, Lock, Bookmark, Radio, UsersRound, MessageCircle, MapPinOff, ShieldAlert, PartyPopper } from 'lucide-react'
import { useApp } from './store.jsx'
import { Avatar, Avatars, Btn, Chip, SkeletonCard, StateBlock, Verified, Toggle, Seg, Wordmark } from './ui.jsx'
import { SessionCard } from './Sessions.jsx'
import { SESSIONS } from './data.js'

const COLORS = [['Midnight', '#17131F'], ['Midnight Soft', '#211B2B'], ['Elevated', '#2B2436'], ['Mzinger Lime', '#A7F04B'], ['Electric Purple', '#8D5CF6'], ['Warm Ivory', '#F5F0E8'], ['Chaos Coral', '#FF735E'], ['Secondary text', '#A49BAE'], ['Border', '#3B3348'], ['Success', '#68D391'], ['Warning', '#F5B942'], ['Error', '#FF626E'], ['Information', '#64B5F6']]
const JOURNEYS = {
  'A · Discover and join': [['Welcome', '/welcome'], ['Sign up', '/signup'], ['Onboarding', '/setup'], ['Discover', '/discover'], ['Session details', '/session/s1']],
  'B · Swipe discovery': [['Discover', '/discover'], ['Swipe Discover', '/swipe']],
  'C · People matching': [['Discover', '/discover'], ['People Discovery', '/people'], ['Direct chat', '/chat/c1']],
  "D · I'm Down": [['Discover', '/discover'], ["I'm Down", '/imdown']],
  'E · Host a session': [['Create', '/create'], ['Host Dashboard', '/host']],
  'F · Messaging': [['Connect', '/connect'], ['Direct chat', '/chat/c1'], ['Session group chat', '/chat/g1']],
}
const TABS = ['00 Cover', '01 Foundations', '02 Components', '03–04 States', '05 Prototypes']

export default function Lab() {
  const { go } = useApp()
  const [tab, setTab] = useState(TABS[0])
  const [frame, setFrame] = useState('/discover')
  const [tog, setTog] = useState(true)
  const [seg, setSeg] = useState('One person')
  const base = window.location.pathname

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px 80px' }}>
      <div className="row between wrap" style={{ marginBottom: 24 }}>
        <div className="row"><button className="icon-btn" aria-label="Back to app" onClick={() => go('/discover')}><ArrowLeft size={20} /></button><Wordmark /><span className="tag lime">Design lab</span></div>
        <Btn variant="secondary" size="sm" onClick={() => go('/welcome')}>Restart prototype</Btn>
      </div>
      <div className="tabs">{TABS.map((t) => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>

      {tab === TABS[0] && <div className="col" style={{ gap: 24 }}>
        <h1 className="display" style={{ fontSize: 'clamp(40px,7vw,80px)' }}>Your people.<br />Your plans.<br /><span style={{ color: 'var(--lime)' }}>Your sherehe.</span></h1>
        <p className="muted" style={{ fontSize: 18, maxWidth: 640 }}>A people-first social discovery network for Kenya. This is a front-end prototype: every user, session and message is fictional sample data and nothing is stored.</p>
        <div className="grid">{[["What's happening?", 'Discover and Swipe Discover'], ['Who is going?', 'Participants, profiles and People Discovery'], ['Can I join?', 'Open, approval-based and private sessions']].map(([a, b]) => <div key={a} className="card pad"><h3 className="display" style={{ fontSize: 22 }}>{a}</h3><p className="muted small">{b}</p></div>)}</div>
        <div className="row wrap"><Btn className="btn-lg" onClick={() => go('/welcome')}>Start at Welcome</Btn><Btn variant="secondary" className="btn-lg" onClick={() => go('/discover')}>Jump to Discover</Btn></div>
      </div>}

      {tab === TABS[1] && <div className="col" style={{ gap: 28 }}>
        <section><h2 style={{ marginBottom: 12 }}>Colour</h2><div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))' }}>{COLORS.map(([n, h]) => <div key={n} className="swatch" style={{ background: h, color: ['#A7F04B', '#F5F0E8', '#68D391', '#F5B942', '#A49BAE', '#64B5F6', '#FF735E'].includes(h) ? '#17131F' : '#F5F0E8' }}>{n}<span style={{ opacity: .7 }}>{h}</span></div>)}</div></section>
        <section className="card pad col"><h2>Typography</h2>
          <div className="display" style={{ fontSize: 56 }}>Space Grotesk Display</div>
          <h1 style={{ fontSize: 34 }}>Manrope Heading 34 / ExtraBold</h1><h2 style={{ fontSize: 22 }}>Manrope Heading 22</h2><p>Body 15. Find your people, make a plan, show up.</p><p className="small muted">Metadata 13. Westlands · Today, 7:30 PM</p></section>
        <section className="card pad"><h2 style={{ marginBottom: 12 }}>Spacing and radius</h2><div className="row wrap" style={{ alignItems: 'flex-end' }}>{[4, 8, 12, 16, 24, 32, 48].map((s) => <div key={s} className="center xs muted"><div style={{ width: s, height: s, background: 'var(--purple)', margin: '0 auto 4px' }} />{s}</div>)}
          {[['sm 10', 10], ['md 16', 16], ['lg 24', 24], ['pill', 999]].map(([n, r]) => <div key={n} className="center xs muted"><div style={{ width: 72, height: 48, border: '2px solid var(--lime)', borderRadius: r, margin: '0 auto 4px' }} />{n}</div>)}</div></section>
      </div>}

      {tab === TABS[2] && <div className="col" style={{ gap: 24 }}>
        <section className="card pad col"><h3>Buttons</h3><div className="row wrap"><Btn>Primary</Btn><Btn variant="purple">Purple</Btn><Btn variant="secondary">Secondary</Btn><Btn variant="ghost">Ghost</Btn><Btn variant="danger">Danger</Btn><Btn disabled>Disabled</Btn><Btn size="sm">Small</Btn></div></section>
        <section className="card pad col"><h3>Chips, tags, badges</h3><div className="row wrap"><Chip on>Selected</Chip><Chip>Default</Chip><span className="tag">Category</span><span className="tag lime">Open</span><span className="tag coral">Full</span><span className="tag warn">Pending</span><span className="tag err">Cancelled</span><span className="tag ok">Going</span><span className="tag info">Info</span><Verified label="Verified host" /></div></section>
        <section className="card pad col"><h3>Controls and identity</h3><div className="row wrap"><Toggle on={tog} onChange={setTog} label="Demo toggle" /><div style={{ minWidth: 280 }}><Seg value={seg} options={['One person', 'Small group', 'Anyone']} onChange={setSeg} /></div><Avatar id="alex" size={48} /><Avatar id="njeri" size={48} /><Avatars ids={['alex', 'njeri', 'kip', 'fatma', 'odhis', 'mwende']} /></div></section>
        <section><h3 style={{ marginBottom: 12 }}>Session card</h3><div className="grid"><SessionCard s={SESSIONS.find((s) => s.id === 's1')} onOpen={() => go('/session/s1')} /><SessionCard s={SESSIONS.find((s) => s.id === 's10')} onOpen={() => go('/session/s10')} /></div></section>
      </div>}

      {tab === TABS[3] && <div className="col" style={{ gap: 28 }}>
        <section><h3 style={{ marginBottom: 12 }}>Loading</h3><div className="grid"><SkeletonCard /><SkeletonCard /></div></section>
        <section><h3 style={{ marginBottom: 12 }}>Empty</h3><div className="grid">
          <StateBlock icon={MapPinOff} title="No sessions nearby" text="Try a wider area or start something yourself." />
          <StateBlock icon={UsersRound} title="No matches yet" text="Keep swiping. Mutual interest creates a match." />
          <StateBlock icon={MessageCircle} title="No conversations yet" text="Match or join a session to start chatting." />
          <StateBlock icon={Bookmark} title="Keeping your options open? Smart move." text="Save something interesting when you find it." />
          <StateBlock icon={Radio} title="No active broadcasts" text="Be the first to say you're down." /></div></section>
        <section><h3 style={{ marginBottom: 12 }}>Error</h3><div className="grid">
          <StateBlock tone="var(--err)" icon={AlertTriangle} title="Couldn't load sessions" text="Something went wrong on our side. Give it another go." action={<Btn variant="secondary">Try again</Btn>} />
          <StateBlock tone="var(--warn)" icon={WifiOff} title="Connection lost" text="You're offline. We'll reconnect automatically." action={<Btn variant="secondary">Retry</Btn>} />
          <StateBlock tone="var(--err)" icon={XCircle} title="Session unavailable" text="This session was removed or is no longer public." action={<Btn variant="secondary">Back to Discover</Btn>} />
          <StateBlock tone="var(--err)" icon={AlertTriangle} title="Request failed" text="Your request did not go through. Nothing was changed." action={<Btn variant="secondary">Try again</Btn>} /></div></section>
        <section><h3 style={{ marginBottom: 12 }}>Success</h3><div className="grid">
          {[['Session published', 'Your session is live. Let\'s see who shows up.'], ['Join request sent', 'The host will reply soon.'], ['Session joined', 'You\'re in. Say hi in the chat.'], ['Match created', 'It\'s a match! Say hello.'], ['Message sent', 'Delivered.'], ['Broadcast activated', 'You\'re down. People nearby can see you.']].map(([t, d]) => <div key={t} className="notice ok"><CheckCircle2 size={20} style={{ flex: 'none' }} /><span><b>{t}</b><br />{d}</span></div>)}</div></section>
        <section><h3 style={{ marginBottom: 12 }}>Restricted</h3><div className="grid">
          <div className="notice warn"><Clock size={20} /><span><b>Session full.</b> Save it and we'll tell you if a space opens.</span></div>
          <div className="notice err"><XCircle size={20} /><span><b>Session cancelled.</b> The host cancelled this session.</span></div>
          <div className="notice warn"><Clock size={20} /><span><b>Session expired.</b> This session has already happened.</span></div>
          <div className="notice err"><Ban size={20} /><span><b>User blocked.</b> You can't message each other.</span></div>
          <div className="notice err"><ShieldAlert size={20} /><span><b>Account restricted.</b> Contact support to appeal.</span></div></div></section>
      </div>}

      {tab === TABS[4] && <div>
        <p className="muted" style={{ marginBottom: 16, maxWidth: 680 }}>The Android layout is the same app rendered in a 393 × 852 frame, so you see the real mobile navigation, bottom sheets and sticky actions. Pick a journey step to drive it.</p>
        <div className="row wrap" style={{ alignItems: 'flex-start', gap: 32 }}>
          <div className="phone"><iframe title="Android prototype" src={`${base}#${frame}`} /></div>
          <div className="col grow" style={{ minWidth: 280 }}>
            {Object.entries(JOURNEYS).map(([j, steps]) => <div key={j} className="card pad-s col"><b>Journey {j}</b><div className="row wrap" style={{ gap: 6 }}>{steps.map(([l, p], i) => <Chip key={l + i} on={frame === p} onClick={() => setFrame(p)}>{i + 1}. {l}</Chip>)}</div></div>)}
            <p className="small muted">Prefer the web layout? Use the same step on desktop through the main app. Resize below 900px to see it switch.</p>
          </div>
        </div>
      </div>}
    </div>
  )
}
