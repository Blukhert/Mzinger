import { useState } from 'react'
import { ArrowLeft, ImagePlus, CheckCircle2, MapPin, Clock, Users, Wallet, Globe, UserCheck, Lock, Pencil, XCircle, UserMinus, Check, X, MessageCircle, PlusCircle } from 'lucide-react'
import { useApp } from './store.jsx'
import { AREAS, CATEGORIES, HOST_REQUESTS, IMG, PEOPLE } from './data.js'
import { Avatar, Avatars, Btn, Chip, Cover, StateBlock, Verified } from './ui.jsx'
import { Header } from './Discover.jsx'
import { SessionCard, joinLabel } from './Sessions.jsx'

const STEPS = ['Activity', 'Location', 'Date & time', 'Capacity', 'Budget', 'Joining', 'Review']
const COVERS = [IMG.mishkaki, IMG.boardgames, IMG.karura, IMG.gaming, null]

export default function Create() {
  const { addSession, go, say } = useApp()
  const [n, setN] = useState(0)
  const [pubId, setPubId] = useState(null)
  const [busy, setBusy] = useState(false)
  const [tried, setTried] = useState(false)
  const [f, setF] = useState({ title: '', cat: 'Food', desc: '', cover: 0, area: 'Westlands', place: '', date: 'Friday', time: '19:00', end: '', cap: 6, min: 3, budget: '', join: 'open' })
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }))
  const valid = [f.title.trim().length > 2, f.area && f.place.trim().length > 2, f.date && f.time, f.cap >= f.min && f.cap >= 2, true, true, true][n]

  const draft = () => ({ id: 'n' + Date.now(), title: f.title || 'Untitled session', cat: f.cat, area: f.area, place: f.place || f.area, when: 'later', time: `${f.date}, ${f.time}`, going: 1, cap: f.cap, min: f.min, budget: f.budget ? 'KSh ' + f.budget : 'Free', budgetMax: Number(f.budget) || 0, host: 'me', join: f.join, status: 'open', img: COVERS[f.cover], people: ['me'], desc: f.desc || 'Come along and meet new people.', rules: ['Be kind and on time', 'First meetup? Public place only'] })
  const next = () => { if (!valid) return setTried(true); setTried(false); setN(n + 1) }
  const publish = () => { setBusy(true); setTimeout(() => { const s = draft(); addSession(s); setPubId(s.id); setBusy(false) }, 900) }

  if (pubId) return (
    <div className="success" style={{ minHeight: '60vh', justifyContent: 'center' }} role="status">
      <div className="big"><CheckCircle2 size={44} /></div>
      <h1 className="display" style={{ fontSize: 34 }}>Your session is live.</h1>
      <p className="muted" style={{ fontSize: 17 }}>Let's see who shows up.</p>
      <div className="row wrap" style={{ justifyContent: 'center' }}><Btn className="btn-lg" onClick={() => go('/session/' + pubId)}>View Session</Btn><Btn variant="secondary" className="btn-lg" onClick={() => go('/host')}>Host Dashboard</Btn></div>
    </div>
  )

  return (
    <>
      <Header title="Host a session" sub={`Step ${n + 1} of ${STEPS.length} · ${STEPS[n]}`} />
      <div className="steps" aria-hidden>{STEPS.map((s, i) => <i key={s} className={i <= n ? 'on' : ''} />)}</div>
      <div style={{ maxWidth: 680 }} className="col">
        {n === 0 && <>
          <div className="field"><label htmlFor="t">Session title</label><input id="t" className="input" placeholder="e.g. Mzinga & Mishkaki" value={f.title} onChange={(e) => set('title', e.target.value)} />{tried && !valid && <span className="err-text">Give your session a short title.</span>}</div>
          <div className="field"><label>Category</label><div className="chips" style={{ flexWrap: 'wrap' }}>{CATEGORIES.map((c) => <Chip key={c.id} on={f.cat === c.id} onClick={() => set('cat', c.id)}>{c.id}</Chip>)}</div></div>
          <div className="field"><label htmlFor="d">Description</label><textarea id="d" className="input" placeholder="What is the plan? Who is it for?" value={f.desc} onChange={(e) => set('desc', e.target.value)} /></div>
          <div className="field"><label>Cover image</label><div className="chips">{COVERS.map((c, i) => <button key={i} aria-label={`Cover option ${i + 1}`} aria-pressed={f.cover === i} onClick={() => set('cover', i)} style={{ width: 96, height: 72, borderRadius: 14, flex: 'none', overflow: 'hidden', border: f.cover === i ? '2px solid var(--lime)' : '1px solid var(--border)', background: c ? undefined : 'var(--elev)', display: 'grid', placeItems: 'center' }}>{c ? <img src={c} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <ImagePlus size={22} color="var(--muted)" />}</button>)}</div></div>
        </>}
        {n === 1 && <>
          <div className="field"><label htmlFor="a">Town or neighbourhood</label><select id="a" className="input" value={f.area} onChange={(e) => set('area', e.target.value)}>{[...AREAS, 'Karura Forest'].map((a) => <option key={a}>{a}</option>)}</select></div>
          <div className="field"><label htmlFor="p">General meeting area</label><input id="p" className="input" placeholder="e.g. Cafe near Yaya Centre" value={f.place} onChange={(e) => set('place', e.target.value)} />{tried && !valid && <span className="err-text">Add a general meeting area.</span>}</div>
          <div className="notice info"><MapPin size={18} style={{ flex: 'none' }} /><span>Choose a public place, like a cafe, park or mall entrance. Never post a private home address. Exact details are shared in chat with approved guests.</span></div>
        </>}
        {n === 2 && <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))' }}>
          <div className="field"><label htmlFor="dt">Date</label><select id="dt" className="input" value={f.date} onChange={(e) => set('date', e.target.value)}>{['Today', 'Tomorrow', 'Friday', 'Saturday', 'Sunday'].map((d) => <option key={d}>{d}</option>)}</select></div>
          <div className="field"><label htmlFor="st">Start time</label><input id="st" type="time" className="input" value={f.time} onChange={(e) => set('time', e.target.value)} /></div>
          <div className="field"><label htmlFor="en">End time (optional)</label><input id="en" type="time" className="input" value={f.end} onChange={(e) => set('end', e.target.value)} /></div>
        </div>}
        {n === 3 && <>
          <Stepper label="Maximum participants" v={f.cap} on={(v) => set('cap', Math.max(2, Math.min(30, v)))} />
          <Stepper label="Minimum participants (optional)" v={f.min} on={(v) => set('min', Math.max(1, Math.min(f.cap, v)))} />
          <p className="small muted">Small groups tend to work best. 4 to 8 people is the sweet spot.</p>
          {tried && !valid && <span className="err-text">Maximum must be at least the minimum.</span>}
        </>}
        {n === 4 && <>
          <div className="field"><label htmlFor="b">Approximate budget per person (KSh, optional)</label><input id="b" className="input" inputMode="numeric" placeholder="Leave empty for free" value={f.budget} onChange={(e) => set('budget', e.target.value.replace(/\D/g, ''))} /></div>
          <div className="notice info"><Wallet size={18} style={{ flex: 'none' }} /><span>This is only a guide so people know what to expect. Mzinger does not collect money or sell tickets.</span></div>
        </>}
        {n === 5 && <div className="col" role="radiogroup" aria-label="Joining preference">
          {[['open', Globe, 'Anyone can join', 'People join instantly until it is full.'], ['approval', UserCheck, 'Host approval required', 'You review each request first.'], ['private', Lock, 'Restricted / private', 'Invite only. People can ask for access.']].map(([k, I, t, d]) =>
            <button key={k} role="radio" aria-checked={f.join === k} className={`opt ${f.join === k ? 'on' : ''}`} onClick={() => set('join', k)}><span className="ico"><I size={20} /></span><span><b>{t}</b><span className="small muted" style={{ display: 'block' }}>{d}</span></span></button>)}
        </div>}
        {n === 6 && <><p className="muted">This is how your session will appear.</p><div style={{ maxWidth: 360 }}><SessionCard s={draft()} onOpen={() => {}} /></div><div className="notice info"><Users size={18} style={{ flex: 'none' }} /><span>{joinLabel[f.join]}. Up to {f.cap} people. Starts {f.date}, {f.time}.</span></div></>}

        <div className="row" style={{ marginTop: 8 }}>
          {n > 0 && <Btn variant="secondary" onClick={() => setN(n - 1)}><ArrowLeft size={18} />Back</Btn>}
          {n < 6 ? <Btn className="grow btn-lg" onClick={next}>Continue</Btn> : <Btn className="grow btn-lg" disabled={busy} onClick={publish}>{busy ? 'Publishing...' : 'Publish Session'}</Btn>}
        </div>
      </div>
    </>
  )
}

function Stepper({ label, v, on }) {
  return <div className="row between card pad-s"><b>{label}</b><div className="row"><button className="icon-btn" aria-label="Decrease" onClick={() => on(v - 1)}>−</button><b style={{ minWidth: 28, textAlign: 'center', fontSize: 20 }}>{v}</b><button className="icon-btn" aria-label="Increase" onClick={() => on(v + 1)}>+</button></div></div>
}

export function Host() {
  const { sessions, setSessions, go, say, setReport } = useApp()
  const mine = sessions.filter((s) => s.host === 'me')
  const [tab, setTab] = useState('Published')
  const [reqs, setReqs] = useState(HOST_REQUESTS)
  const [sel, setSel] = useState(mine[0]?.id)
  const [edit, setEdit] = useState(false)
  const s = mine.find((x) => x.id === sel) || mine[0]
  const upd = (id, patch) => setSessions((all) => all.map((x) => (x.id === id ? { ...x, ...patch } : x)))

  if (!mine.length) return <><Header title="Host Dashboard" /><StateBlock icon={PlusCircle} title="You have not hosted anything yet" text="Start a small plan. Even three people make a great session." action={<Btn onClick={() => go('/create')}>Host a session</Btn>} /></>
  const decide = (r, ok) => { setReqs((x) => x.filter((y) => y.id !== r.id)); if (ok) upd(s.id, { going: s.going + 1, people: [...s.people, r.who] }); say(ok ? `${PEOPLE[r.who].display} approved` : 'Request declined') }

  return (
    <>
      <Header title="Host Dashboard" sub="Your sessions" />
      <div className="chips" style={{ marginBottom: 16 }}>{mine.map((m) => <Chip key={m.id} on={s.id === m.id} onClick={() => setSel(m.id)}>{m.title}</Chip>)}<Btn size="sm" variant="secondary" onClick={() => go('/create')}><PlusCircle size={16} />New</Btn></div>
      <div className="tabs" role="tablist">{['Published', `Join requests${s.id === 'h1' && reqs.length ? ` (${reqs.length})` : ''}`, 'Participants'].map((t) => <button key={t} role="tab" className={tab.startsWith(t.split(' ')[0]) ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>

      {tab.startsWith('Published') && <div className="sv"><div style={{ maxWidth: 420 }}><SessionCard s={s} /></div>
        <div className="col"><div className="stat card pad-s"><div><b>{s.going}/{s.cap}</b><span className="small muted">going</span></div><div><b>{s.id === 'h1' ? reqs.length : 0}</b><span className="small muted">requests</span></div><div><b>{s.status === 'open' ? 'Live' : 'Cancelled'}</b><span className="small muted">status</span></div></div>
          <div className="row wrap"><Btn variant="secondary" onClick={() => setEdit(true)}><Pencil size={16} />Edit session</Btn><Btn variant="secondary" onClick={() => go('/connect')}><MessageCircle size={16} />Session chat</Btn>
            {s.status === 'open' && <Btn variant="danger" onClick={() => setReport({ type: 'confirm', title: 'Cancel this session?', text: `All ${s.going} participants will be told right away. This cannot be undone.`, cta: 'Cancel session', onConfirm: () => { upd(s.id, { status: 'cancelled' }); say('Session cancelled. Participants notified.') } })}><XCircle size={16} />Cancel session</Btn>}</div></div></div>}

      {tab.startsWith('Join') && (s.id === 'h1' && reqs.length ? <div className="card pad-s">{reqs.map((r) => <div key={r.id} className="listrow"><Avatar id={r.who} size={44} /><div className="grow"><b>{PEOPLE[r.who].display}</b> {PEOPLE[r.who].verified && <Verified />}<div className="small muted">{r.note}</div></div><button className="icon-btn" aria-label="Decline" onClick={() => decide(r, false)}><X size={18} /></button><button className="icon-btn" aria-label="Approve" style={{ background: 'var(--lime)', color: '#17131F' }} onClick={() => decide(r, true)}><Check size={18} /></button></div>)}</div>
        : <StateBlock icon={UserCheck} title="No pending requests" text="When someone asks to join, you will see them here." />)}

      {tab.startsWith('Participants') && <div className="card pad-s">{s.people.map((p) => <div key={p} className="listrow"><Avatar id={p} size={44} /><div className="grow"><b>{PEOPLE[p].display}{p === 'me' ? ' (you, host)' : ''}</b><div className="small muted">{PEOPLE[p].area}</div></div>{p !== 'me' && <Btn variant="danger" size="sm" onClick={() => setReport({ type: 'confirm', title: `Remove ${PEOPLE[p].display}?`, text: 'They will lose access to this session and its chat.', cta: 'Remove participant', onConfirm: () => { upd(s.id, { going: s.going - 1, people: s.people.filter((x) => x !== p) }); say('Participant removed') } })}><UserMinus size={15} />Remove</Btn>}</div>)}</div>}

      {edit && <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && setEdit(false)}><div className="sheet"><div className="grab" /><div className="sheet-head"><h3>Edit session</h3><button className="icon-btn" onClick={() => setEdit(false)} aria-label="Close"><X size={18} /></button></div>
        <div className="sheet-body col"><div className="field"><label htmlFor="et">Title</label><input id="et" className="input" defaultValue={s.title} onChange={(e) => upd(s.id, { title: e.target.value })} /></div>
          <div className="field"><label htmlFor="ec">Maximum participants</label><input id="ec" type="number" className="input" min={s.going} defaultValue={s.cap} onChange={(e) => upd(s.id, { cap: Math.max(s.going, Number(e.target.value) || s.cap) })} /></div>
          <Btn onClick={() => { setEdit(false); say('Session updated') }}>Save changes</Btn></div></div></div>}
    </>
  )
}
