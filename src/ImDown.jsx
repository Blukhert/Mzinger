import { useEffect, useState } from 'react'
import { Utensils, GlassWater, Gamepad2, Compass, Music, Trophy, Trees, Shuffle, MapPin, Clock, Pause, Play, Pencil, Power, Radio, CheckCircle2, Sparkles, WifiOff, RefreshCw } from 'lucide-react'
import { useApp } from './store.jsx'
import { AREAS, PEOPLE } from './data.js'
import { Avatar, Btn, Chip, Seg, StateBlock, Verified } from './ui.jsx'
import { Header } from './Discover.jsx'

const ACT = [['Food', Utensils], ['Drinks', GlassWater], ['Gaming', Gamepad2], ['Exploring', Compass], ['Music', Music], ['Sports', Trophy], ['Outdoor', Trees], ['Something random', Shuffle]]
const WHEN = ['Right now', 'Later today', 'Tomorrow', 'Choose a time']
const GROUP = ['One person', 'Small group', 'Anyone']
const INTENT = ['Just hanging out', 'Activity partners', 'Making new friends', 'Networking']
const EXP = [['1 hour', 60], ['3 hours', 180], ['Until tonight', 420], ['24 hours', 1440]]
const fmt = (m) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`)

export function Expiry({ mins, total }) {
  return (
    <div>
      <div className="row between xs muted" style={{ marginBottom: 4 }}><span className="row" style={{ gap: 4 }}><Clock size={12} />Expires in {fmt(mins)}</span></div>
      <div className="bar"><i style={{ width: Math.max(4, (mins / total) * 100) + '%', background: mins < 30 ? 'var(--coral)' : undefined }} /></div>
    </div>
  )
}

export function BroadcastCard({ b }) {
  const { connected, connect, profile } = useApp()
  const p = PEOPLE[b.who]
  return (
    <article className="card pad-s col">
      <div className="row"><Avatar id={b.who} size={46} />
        <div className="grow"><div style={{ fontWeight: 800 }}>{p.display} is down for {b.activity.toLowerCase()}.</div>
          <div className="small muted row" style={{ gap: 10 }}><span className="row" style={{ gap: 4 }}><MapPin size={13} />{b.area}</span><span>{b.avail}</span>{p.verified && <Verified />}</div></div></div>
      <p className="small">{b.note}</p>
      <div className="row wrap" style={{ gap: 6 }}>{b.shared.map((s) => <span key={s} className={`tag ${profile.interests.includes(s) ? 'lime' : ''}`}>{s}</span>)}</div>
      <Expiry mins={b.expires} total={720} />
      <Btn variant={connected[b.id] ? 'secondary' : 'primary'} disabled={connected[b.id]} onClick={() => connect(b.id)}>{connected[b.id] ? 'Request sent' : 'Connect'}</Btn>
    </article>
  )
}

export default function ImDown() {
  const { mine, setMine, broadcasts, say, prefs, setBroadcasts, online, setOnline } = useApp()
  const [f, setF] = useState({ act: 'Gaming', area: prefs.location, when: 'Right now', budget: '', group: 'Small group', intent: 'Activity partners', exp: 180 })
  const [phase, setPhase] = useState('form')
  const [paused, setPaused] = useState(false)
  const [editing, setEditing] = useState(false)
  const [filter, setFilter] = useState('All')
  const [err, setErr] = useState(false)

  useEffect(() => {
    if (!mine || paused) return
    const t = setInterval(() => setMine((m) => (m && m.mins > 0 ? { ...m, mins: m.mins - 1 } : m)), 60000)
    return () => clearInterval(t)
  }, [mine, paused, setMine])

  const publish = () => {
    setPhase('loading')
    setTimeout(() => {
      if (!online) { setPhase('form'); setErr(true); return }
      setErr(false); setMine({ ...f, mins: f.exp, total: f.exp }); setPhase('form'); setEditing(false); say("Broadcast is live. You're down!")
    }, 900)
  }
  const list = broadcasts.filter((b) => filter === 'All' || b.activity === filter)

  return (
    <>
      <Header title="What's the move?" sub="I'm Down" />
      <p className="muted" style={{ marginTop: -12, marginBottom: 20, fontSize: 16 }}>Let people know what you're up for.</p>

      {mine && !editing ? (
        <div className="card pad col" style={{ borderColor: paused ? 'var(--border)' : 'var(--lime)', marginBottom: 24 }}>
          <div className="row between wrap">
            <div className="row"><span className={paused ? 'tag warn' : 'tag lime'}><Radio size={13} />{paused ? 'Paused' : 'Live now'}</span><span className="tag">Your broadcast</span></div>
          </div>
          <h2 className="display" style={{ fontSize: 26 }}>You're down for {mine.act.toLowerCase()}.</h2>
          <div className="meta"><span><MapPin size={14} />{mine.area}</span><span><Clock size={14} />{mine.when}</span><span>{mine.group}</span><span>{mine.intent}</span>{mine.budget && <span>Approx. KSh {mine.budget}</span>}</div>
          {mine.mins > 0 ? <Expiry mins={mine.mins} total={mine.total} /> : <div className="notice warn">This broadcast has expired. Go live again when you're ready.</div>}
          <div className="row wrap">
            <Btn variant="secondary" size="sm" onClick={() => setEditing(true)}><Pencil size={15} />Edit</Btn>
            <Btn variant="secondary" size="sm" onClick={() => { setPaused(!paused); say(paused ? 'Broadcast resumed' : 'Broadcast paused. People will not see you.') }}>{paused ? <Play size={15} /> : <Pause size={15} />}{paused ? 'Resume' : 'Pause'}</Btn>
            <Btn variant="danger" size="sm" onClick={() => { setMine(null); setPaused(false); say('Broadcast turned off') }}><Power size={15} />Deactivate</Btn>
          </div>
        </div>
      ) : (
        <div className="card pad col" style={{ gap: 20, marginBottom: 24 }}>
          {err && <div className="notice err" role="alert"><WifiOff size={18} /><span>Request failed. Check your connection and try again.</span></div>}
          <div className="field"><label>What are you up for?</label>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(130px,1fr))', gap: 8 }}>
              {ACT.map(([n, I]) => <button key={n} className={`opt ${f.act === n ? 'on' : ''}`} aria-pressed={f.act === n} onClick={() => setF({ ...f, act: n })}><I size={20} color="var(--lime)" /><b className="small">{n}</b></button>)}
            </div></div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))' }}>
            <div className="field"><label htmlFor="ar">Where? (neighbourhood or town)</label>
              <select id="ar" className="input" value={f.area} onChange={(e) => setF({ ...f, area: e.target.value })}>{AREAS.map((a) => <option key={a}>{a}</option>)}</select></div>
            <div className="field"><label htmlFor="bd">Budget (optional, KSh)</label>
              <input id="bd" className="input" inputMode="numeric" placeholder="e.g. 500–1,000" value={f.budget} onChange={(e) => setF({ ...f, budget: e.target.value })} /></div>
          </div>
          <div className="field"><label>When are you free?</label><div className="chips">{WHEN.map((w) => <Chip key={w} on={f.when === w} onClick={() => setF({ ...f, when: w })}>{w}</Chip>)}</div></div>
          <div className="field"><label>Group preference</label><Seg value={f.group} options={GROUP} onChange={(v) => setF({ ...f, group: v })} /></div>
          <div className="field"><label>Social intention</label><div className="chips">{INTENT.map((w) => <Chip key={w} on={f.intent === w} onClick={() => setF({ ...f, intent: w })}>{w}</Chip>)}</div></div>
          <div className="field"><label>Broadcast stays live for</label><Seg value={EXP.find((e) => e[1] === f.exp)[0]} options={EXP.map((e) => e[0])} onChange={(v) => setF({ ...f, exp: EXP.find((e) => e[0] === v)[1] })} /></div>
          <div className="row">{editing && <Btn variant="secondary" onClick={() => setEditing(false)}>Cancel</Btn>}<Btn className="btn-lg grow" disabled={phase === 'loading'} onClick={publish}>{phase === 'loading' ? 'Going live...' : <><Sparkles size={18} />I'm Down!</>}</Btn></div>
          <p className="xs muted center">Only your first name and general area are shown. Broadcasts expire automatically.</p>
        </div>
      )}

      <div className="section-head"><h2>Who else is down</h2></div>
      <div className="chips" style={{ marginBottom: 12 }}>{['All', ...new Set(broadcasts.map((b) => b.activity))].map((a) => <Chip key={a} on={filter === a} onClick={() => setFilter(a)}>{a}</Chip>)}</div>
      {list.length ? <div className="grid">{list.map((b) => <BroadcastCard key={b.id} b={b} />)}</div> : (
        <StateBlock icon={Radio} title="No active broadcasts" text="Nobody is down for that right now. Be the first, others will see you." action={<Btn variant="secondary" onClick={() => setFilter('All')}>Show all</Btn>} />
      )}
    </>
  )
}
