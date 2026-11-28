import { useEffect, useState } from 'react'
import { Bell, Search, MapPin, Layers, SlidersHorizontal, MapPinOff, WifiOff, RefreshCw, ChevronRight, UsersRound } from 'lucide-react'
import { useApp } from './store.jsx'
import { AREAS, CATEGORIES } from './data.js'
import { Btn, CAT_ICON, SkeletonCard, StateBlock, catHue } from './ui.jsx'
import { SessionCard } from './Sessions.jsx'

const DATES = ['Any date', 'Today', 'This weekend']
const BUDGETS = ['Any budget', 'Free', 'Under KSh 500', 'Under KSh 1,000']
const AVAIL = ['Any availability', 'Spaces left', 'Happening now']

export function Header({ title, sub }) {
  const { go, notifs } = useApp()
  const unread = notifs.some((n) => n.unread)
  return (
    <div className="page-head">
      <div>{sub && <div className="muted" style={{ fontWeight: 700 }}>{sub}</div>}<h1 className="display">{title}</h1></div>
      <div className="row" style={{ gap: 8 }}>
        <button className="icon-btn" aria-label="Search" onClick={() => go('/discover?q=1')}><Search size={20} /></button>
        <button className="icon-btn" aria-label="Notifications" onClick={() => go('/notifications')}><Bell size={20} />{unread && <i className="dot" />}</button>
      </div>
    </div>
  )
}

const Sel = ({ value, opts, onChange, label }) => (
  <select aria-label={label} className="chip" value={value} onChange={(e) => onChange(e.target.value)} style={{ appearance: 'none', paddingRight: 14, background: value === opts[0] ? undefined : 'var(--lime)', color: value === opts[0] ? undefined : '#17131F' }}>
    {opts.map((o) => <option key={o} style={{ color: '#000' }}>{o}</option>)}
  </select>
)

export default function Discover() {
  const { sessions, go, profile, prefs, setPrefs, online, setOnline } = useApp()
  const [loading, setLoading] = useState(true)
  const [f, setF] = useState({ area: 'Any area', cat: 'Any activity', date: DATES[0], budget: BUDGETS[0], avail: AVAIL[0] })
  const [q, setQ] = useState('')
  useEffect(() => { const t = setTimeout(() => setLoading(false), 900); return () => clearTimeout(t) }, [])

  const open = sessions.filter((s) => s.status === 'open')
  const filtered = open.filter((s) =>
    (f.area === 'Any area' || s.area === f.area) &&
    (f.cat === 'Any activity' || s.cat === f.cat) &&
    (f.date === 'Any date' || (f.date === 'Today' ? s.time.startsWith('Today') || s.when === 'now' : /Saturday|Sunday/.test(s.time))) &&
    (f.budget === 'Any budget' || (f.budget === 'Free' ? s.budgetMax === 0 : s.budgetMax < (f.budget.includes('500') ? 500 : 1000))) &&
    (f.avail === 'Any availability' || (f.avail === 'Spaces left' ? s.cap - s.going > 0 : s.when === 'now')) &&
    (!q || (s.title + s.cat + s.area).toLowerCase().includes(q.toLowerCase())))
  const filtering = Object.values(f).some((v, i) => v !== ['Any area', 'Any activity', DATES[0], BUDGETS[0], AVAIL[0]][i]) || q

  const now = open.filter((s) => s.when === 'now')
  const soon = open.filter((s) => s.when === 'soon')
  const around = open.filter((s) => ['Westlands', 'Parklands', 'Kilimani', 'Lavington', 'Ngara'].includes(s.area))
  const rec = open.filter((s) => prefs.interests.includes(s.cat) || ['Music', 'Outdoor'].includes(s.cat))

  return (
    <>
      <Header title="What's the plan today?" sub={`Hey, ${profile.display} 👋`} />
      {!online && (
        <div className="banner" style={{ background: 'rgba(245,185,66,.12)', color: 'var(--warn)' }} role="alert"><WifiOff size={18} />Connection lost. Showing saved sessions.<Btn size="sm" variant="secondary" style={{ marginLeft: 'auto' }} onClick={() => setOnline(true)}>Retry</Btn></div>
      )}

      <div className="row wrap" style={{ marginBottom: 16, gap: 8 }}>
        <div className="input-wrap grow" style={{ minWidth: 200 }}>
          <input className="input" placeholder="Search sessions, activities, areas" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search sessions" style={{ paddingLeft: 44 }} />
          <Search size={18} className="muted" style={{ position: 'absolute', left: 14, top: 15 }} />
        </div>
        <label className="chip" style={{ gap: 8 }}><MapPin size={16} color="var(--lime)" />
          <select aria-label="Your area" value={prefs.location} onChange={(e) => setPrefs({ ...prefs, location: e.target.value })} style={{ background: 'transparent', border: 0, fontWeight: 700 }}>
            {AREAS.map((a) => <option key={a} style={{ color: '#000' }}>{a}</option>)}
          </select>
        </label>
      </div>

      <button className="swipe-banner" onClick={() => go('/swipe')}>
        <Layers size={32} />
        <div className="grow"><h3>Swipe Discover</h3><div className="small" style={{ opacity: .85 }}>Flick through sessions one at a time. Nothing is joined until you say so.</div></div>
        <ChevronRight />
      </button>

      <button className="swipe-banner" style={{ background: 'linear-gradient(120deg,#2B2436,#3a2a66)', border: '1px solid var(--border)', marginTop: 10 }} onClick={() => go('/people')}>
        <UsersRound size={28} color="var(--lime)" />
        <div className="grow"><h3 style={{ fontSize: 17 }}>People Discovery</h3><div className="small muted">Find people who share your interests. Mutual interest creates a match.</div></div>
        <ChevronRight />
      </button>

      <div className="chips" style={{ marginTop: 16, alignItems: 'center' }}>
        <SlidersHorizontal size={18} className="muted" style={{ flex: 'none' }} />
        <Sel label="Location" value={f.area} opts={['Any area', ...AREAS, 'Karura Forest']} onChange={(v) => setF({ ...f, area: v })} />
        <Sel label="Activity" value={f.cat} opts={['Any activity', ...CATEGORIES.map((c) => c.id)]} onChange={(v) => setF({ ...f, cat: v })} />
        <Sel label="Date" value={f.date} opts={DATES} onChange={(v) => setF({ ...f, date: v })} />
        <Sel label="Budget" value={f.budget} opts={BUDGETS} onChange={(v) => setF({ ...f, budget: v })} />
        <Sel label="Availability" value={f.avail} opts={AVAIL} onChange={(v) => setF({ ...f, avail: v })} />
      </div>

      {loading ? (
        <div className="grid section" aria-busy="true" aria-label="Loading sessions">{[1, 2, 3].map((i) => <SkeletonCard key={i} />)}</div>
      ) : filtering ? (
        <div className="section">
          <div className="section-head"><h2>{filtered.length} session{filtered.length === 1 ? '' : 's'}</h2><button className="link" onClick={() => { setF({ area: 'Any area', cat: 'Any activity', date: DATES[0], budget: BUDGETS[0], avail: AVAIL[0] }); setQ('') }}>Clear filters</button></div>
          {filtered.length ? <div className="grid">{filtered.map((s) => <SessionCard key={s.id} s={s} />)}</div> : (
            <StateBlock icon={MapPinOff} title="No sessions nearby" text="Nothing matches those filters right now. Try a wider area, or start something yourself." action={<div className="row"><Btn variant="secondary" onClick={() => { setF({ area: 'Any area', cat: 'Any activity', date: DATES[0], budget: BUDGETS[0], avail: AVAIL[0] }); setQ('') }}>Clear filters</Btn><Btn onClick={() => go('/create')}>Host a session</Btn></div>} />
          )}
        </div>
      ) : (
        <>
          {now.length > 0 && <Row title="Happening Now" items={now} live />}
          <Row title="Starting Soon" items={soon} />
          <Row title="Around You" items={around} sub={prefs.location + ' and nearby'} />
          <Row title="Recommended for You" items={rec} sub="Based on your interests" />
          <div className="section">
            <div className="section-head"><h2>Explore Categories</h2></div>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))' }}>
              {CATEGORIES.slice(0, 8).map((c) => { const I = CAT_ICON[c.id]; return (
                <button key={c.id} className="cat-card" style={{ background: `linear-gradient(140deg,hsl(${c.hue} 55% 26%),hsl(${c.hue} 45% 16%))` }} onClick={() => setF({ ...f, cat: c.id })}>
                  <I size={26} color={`hsl(${c.hue} 90% 75%)`} />{c.id}
                </button>) })}
            </div>
          </div>
        </>
      )}
    </>
  )
}

function Row({ title, items, sub, live }) {
  return (
    <div className="section">
      <div className="section-head"><h2 className="row" style={{ gap: 10 }}>{live && <i className="live-dot" />}{title}</h2>{sub && <span className="small muted hide-m">{sub}</span>}</div>
      <div className="hscroll">{items.map((s) => <SessionCard key={s.id} s={s} />)}</div>
    </div>
  )
}
