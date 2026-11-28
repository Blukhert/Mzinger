import { useEffect, useState } from 'react'
import { Bookmark, BookmarkX, Clock, MapPin, Users, BadgeCheck, Pencil, UserPlus, CalendarCheck, Bell, BellOff, ShieldCheck, Heart, MessageCircle, XCircle, Radio, CheckCheck, Lock, LogOut, Eye, Camera, X, Settings as SettingsIcon, ChevronRight, Flag } from 'lucide-react'
import { useApp } from './store.jsx'
import { AREAS, CATEGORIES } from './data.js'
import { Avatar, Btn, Chip, StateBlock, Toggle, Verified, Sheet, Cover } from './ui.jsx'
import { Header } from './Discover.jsx'
import { SessionCard } from './Sessions.jsx'

export function Saved() {
  const { saved, sessions, toggleSave, go, join, joins } = useApp()
  const list = saved.map((id) => sessions.find((s) => s.id === id)).filter(Boolean)
  const upcoming = list.filter((s) => s.status === 'open' || s.status === 'full')
  const recent = list.filter((s) => s.status === 'cancelled' || s.status === 'expired')
  const Row = ({ s }) => {
    const bad = s.status !== 'open'
    return (
      <div className="card pad-s row" style={{ alignItems: 'stretch', opacity: bad ? 0.85 : 1 }}>
        <div style={{ width: 110, flex: 'none', borderRadius: 14, overflow: 'hidden' }} className="hide-m"><Cover s={s} /></div>
        <div className="grow col" style={{ gap: 6 }}>
          <div className="row wrap" style={{ gap: 8 }}><b style={{ fontSize: 17 }}>{s.title}</b>
            {s.status === 'full' && <span className="tag coral">Full</span>}{s.status === 'cancelled' && <span className="tag err">Cancelled</span>}{s.status === 'expired' && <span className="tag">Expired</span>}{joins[s.id] && <span className="tag ok">{joins[s.id] === 'joined' ? 'Going' : 'Requested'}</span>}</div>
          <div className="meta"><span><MapPin size={14} />{s.area}</span><span><Clock size={14} />{s.time}</span><span><Users size={14} />{s.going}/{s.cap}</span></div>
          <div className="row wrap" style={{ marginTop: 'auto' }}>
            <Btn size="sm" variant="secondary" onClick={() => go('/session/' + s.id)}>Open</Btn>
            {s.status === 'open' && !joins[s.id] && <Btn size="sm" onClick={() => go('/session/' + s.id)}>Join</Btn>}
            <Btn size="sm" variant="ghost" onClick={() => toggleSave(s.id)} aria-label={`Remove ${s.title} from saved`}><BookmarkX size={16} />Remove</Btn>
          </div>
        </div>
      </div>
    )
  }
  return (
    <>
      <Header title="Saved sessions" sub="Keeping your options open" />
      {!list.length ? <StateBlock icon={Bookmark} title="Keeping your options open? Smart move." text="Save something interesting when you find it." action={<Btn onClick={() => go('/discover')}>Browse sessions</Btn>} /> : <>
        <div className="section-head"><h2>Upcoming</h2></div><div className="col">{upcoming.map((s) => <Row key={s.id} s={s} />)}{!upcoming.length && <p className="muted">Nothing upcoming saved.</p>}</div>
        {recent.length > 0 && <><div className="section-head section"><h2>No longer available</h2></div><div className="col">{recent.map((s) => <Row key={s.id} s={s} />)}</div></>}
      </>}
    </>
  )
}

const PREFS = [['Join requests', true], ['Matches and messages', true], ['Saved sessions starting soon', true], ['Broadcast responses', true], ['Promotions and tips', false]]
export function Settings() {
  const { go, setReport, say, prefs, setPrefs } = useApp()
  const [t, setT] = useState(() => Object.fromEntries(PREFS.map(([k, v]) => [k, v])))
  const [priv, setPriv] = useState({ 'Show my area on profile': true, 'Show verified badge': true, 'Appear in People Discovery': true, 'Share approximate distance': false })
  return (
    <>
      <Header title="Settings" sub="Account" />
      <div className="col" style={{ maxWidth: 680, gap: 20 }}>
        <section className="card pad-s"><h3 style={{ marginBottom: 6 }}>Privacy</h3>{Object.entries(priv).map(([k, v]) => <div key={k} className="listrow"><span className="grow">{k}</span><Toggle on={v} label={k} onChange={(x) => setPriv({ ...priv, [k]: x })} /></div>)}
          <p className="xs muted" style={{ marginTop: 8 }}>Your exact location, full date of birth and contact details are never shown.</p></section>
        <section className="card pad-s"><h3 style={{ marginBottom: 6 }}>Notifications</h3>{PREFS.map(([k]) => <div key={k} className="listrow"><span className="grow">{k}</span><Toggle on={t[k]} label={k} onChange={(x) => setT({ ...t, [k]: x })} /></div>)}</section>
        <section className="card pad-s"><h3 style={{ marginBottom: 6 }}>Location</h3><div className="field"><label htmlFor="loc">Your area</label><select id="loc" className="input" value={prefs.location} onChange={(e) => setPrefs({ ...prefs, location: e.target.value })}>{AREAS.map((a) => <option key={a}>{a}</option>)}</select></div></section>
        <section className="card pad-s col" style={{ gap: 4 }}><h3>Safety</h3>
          <button className="listrow" onClick={() => setReport({ type: 'safety' })}><ShieldCheck size={18} color="var(--lime)" /><span className="grow" style={{ textAlign: 'left' }}>Safety information</span><ChevronRight size={18} /></button>
          <button className="listrow" onClick={() => say('Blocked users list is empty')}><Lock size={18} /><span className="grow" style={{ textAlign: 'left' }}>Blocked users</span><ChevronRight size={18} /></button></section>
        <Btn variant="danger" onClick={() => go('/welcome')}><LogOut size={18} />Sign out</Btn>
      </div>
    </>
  )
}

export function Profile() {
  const { profile, setProfile, sessions, joins, go, say, prefs } = useApp()
  const [tab, setTab] = useState('Sessions')
  const [loading, setLoading] = useState(true)
  const [edit, setEdit] = useState(false)
  const [draft, setDraft] = useState(profile)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 700); return () => clearTimeout(t) }, [])
  const hosted = sessions.filter((s) => s.host === 'me')
  const joined = sessions.filter((s) => joins[s.id] === 'joined')

  if (loading) return <div className="col" aria-busy="true" aria-label="Loading profile"><div className="row"><div className="skel" style={{ width: 96, height: 96, borderRadius: 48 }} /><div className="col grow"><div className="skel" style={{ height: 28, width: '50%' }} /><div className="skel" style={{ height: 16, width: '30%' }} /></div></div><div className="skel" style={{ height: 80 }} /><div className="skel" style={{ height: 180 }} /></div>

  return (
    <>
      <Header title="Profile" sub="You" />
      <div className="card pad row wrap" style={{ gap: 20, alignItems: 'flex-start' }}>
        <Avatar id="me" size={96} />
        <div className="grow col" style={{ gap: 8, minWidth: 220 }}>
          <div className="row between wrap"><div><h2 className="display" style={{ fontSize: 28 }}>{profile.name}, {profile.age}</h2><div className="muted row" style={{ gap: 6 }}><MapPin size={14} />{prefs.location}, Nairobi</div></div>
            <div className="row"><Btn variant="secondary" size="sm" onClick={() => { setDraft(profile); setEdit(true) }}><Pencil size={15} />Edit profile</Btn><button className="icon-btn" aria-label="Settings" onClick={() => go('/settings')}><SettingsIcon size={18} /></button></div></div>
          <p>{profile.bio}</p>
          <div className="row wrap" style={{ gap: 6 }}><span className="tag lime"><BadgeCheck size={13} />Verified adult (18+)</span>{profile.interests.map((i) => <span key={i} className="tag">{i}</span>)}</div>
          <div className="row wrap" style={{ gap: 6 }}><span className="xs muted">Looking for:</span>{['Finding people', 'Discovering activities', 'Joining sessions'].map((i) => <span key={i} className="tag info">{i}</span>)}</div>
          <div className="stat" style={{ marginTop: 8 }}><div><b>{joined.length + 6}</b><span className="small muted">attended</span></div><div><b>{hosted.length}</b><span className="small muted">hosted</span></div><div><b>14</b><span className="small muted">connections</span></div></div>
        </div>
      </div>
      <div className="tabs" style={{ marginTop: 24 }}>{['Sessions', 'Hosted', 'Privacy'].map((t) => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t === 'Sessions' ? 'Session history' : t === 'Hosted' ? 'Hosted sessions' : 'What others see'}</button>)}</div>
      {tab === 'Sessions' && (joined.length ? <div className="grid">{joined.map((s) => <SessionCard key={s.id} s={s} />)}</div> : <StateBlock icon={CalendarCheck} title="No sessions yet" text="Join your first session and it will appear here." action={<Btn onClick={() => go('/discover')}>Discover</Btn>} />)}
      {tab === 'Hosted' && (hosted.length ? <div className="grid">{hosted.map((s) => <SessionCard key={s.id} s={s} />)}</div> : <StateBlock icon={UserPlus} title="Nothing hosted yet" text="Create a session to get people together." action={<Btn onClick={() => go('/create')}>Host a session</Btn>} />)}
      {tab === 'Privacy' && <div className="card pad-s col" style={{ maxWidth: 560 }}><div className="listrow"><Eye size={18} color="var(--lime)" /><span>Visible: name, age, general area, bio, interests</span></div><div className="listrow"><Lock size={18} color="var(--coral)" /><span>Never shown: exact location, full date of birth, phone, email</span></div></div>}
      {edit && <Sheet title="Edit profile" onClose={() => setEdit(false)}><div className="col">
        <div className="field"><label htmlFor="n">Display name</label><input id="n" className="input" value={draft.display} onChange={(e) => setDraft({ ...draft, display: e.target.value })} /></div>
        <div className="field"><label htmlFor="bio">Bio</label><textarea id="bio" className="input" maxLength={160} value={draft.bio} onChange={(e) => setDraft({ ...draft, bio: e.target.value })} /><span className="xs muted">{draft.bio.length}/160</span></div>
        <div className="field"><label>Interests</label><div className="chips" style={{ flexWrap: 'wrap' }}>{CATEGORIES.map((c) => <Chip key={c.id} on={draft.interests.includes(c.id)} onClick={() => setDraft({ ...draft, interests: draft.interests.includes(c.id) ? draft.interests.filter((x) => x !== c.id) : [...draft.interests, c.id] })}>{c.id}</Chip>)}</div></div>
        <Btn onClick={() => { setProfile(draft); setEdit(false); say('Profile updated') }}>Save</Btn></div></Sheet>}
    </>
  )
}

const KIND = { request: [UserPlus, 'var(--purple)', 'Requests'], approved: [CheckCheck, 'var(--ok)', 'Requests'], match: [Heart, 'var(--coral)', 'Matches'], message: [MessageCircle, 'var(--info)', 'Messages'], soon: [Clock, 'var(--warn)', 'Sessions'], broadcast: [Radio, 'var(--lime)', 'Broadcasts'], cancelled: [XCircle, 'var(--err)', 'Sessions'] }
export function Notifications() {
  const { notifs, setNotifs, go } = useApp()
  const [cat, setCat] = useState('All')
  const cats = ['All', 'Requests', 'Matches', 'Messages', 'Sessions', 'Broadcasts']
  const list = notifs.filter((n) => cat === 'All' || KIND[n.kind][2] === cat)
  return (
    <>
      <Header title="Notifications" sub="Activity" />
      <div className="row between wrap" style={{ marginBottom: 12 }}><div className="chips">{cats.map((c) => <Chip key={c} on={cat === c} onClick={() => setCat(c)}>{c}</Chip>)}</div><button className="link" onClick={() => setNotifs(notifs.map((n) => ({ ...n, unread: false })))}>Mark all read</button></div>
      <div className="col" style={{ maxWidth: 720 }}>
        {list.length ? list.map((n) => { const [I, c] = KIND[n.kind]; return (
          <button key={n.id} className={`notif ${n.unread ? 'unread-bg' : ''}`} onClick={() => { setNotifs(notifs.map((x) => x.id === n.id ? { ...x, unread: false } : x)); go(n.to) }}>
            <span className="ni" style={{ background: 'var(--elev)', color: c }}><I size={20} /></span>
            <span className="grow"><span style={{ fontWeight: n.unread ? 800 : 600 }}>{n.text}</span><span className="xs muted" style={{ display: 'block' }}>{n.time} ago · {KIND[n.kind][2]}</span></span>{n.unread && <i className="dot" style={{ position: 'static', marginTop: 6 }} />}
          </button>) }) : <StateBlock icon={BellOff} title="All caught up" text="Nothing new in this category." />}
      </div>
    </>
  )
}
