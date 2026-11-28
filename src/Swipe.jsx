import { useRef, useState } from 'react'
import { X, Undo2, Bookmark, Heart, ArrowLeft, MapPin, Clock, Users, Wallet, PartyPopper } from 'lucide-react'
import { useApp } from './store.jsx'
import { PEOPLE } from './data.js'
import { Avatar, Btn, Cover, StateBlock, Verified } from './ui.jsx'
import { SessionView } from './Sessions.jsx'
import { Sheet } from './ui.jsx'

// Shared gesture hook. Session swipe and people swipe each keep their own deck state.
export function useDrag(onDecide, locked) {
  const [d, setD] = useState({ x: 0, y: 0, on: false })
  const st = useRef(null)
  const cur = useRef(d)
  const set = (v) => { cur.current = v; setD(v) }
  return {
    d,
    bind: {
      onPointerDown: (e) => { if (locked) return; st.current = { x: e.clientX, y: e.clientY }; set({ x: 0, y: 0, on: true }); e.currentTarget.setPointerCapture(e.pointerId) },
      onPointerMove: (e) => { if (st.current) set({ x: e.clientX - st.current.x, y: e.clientY - st.current.y, on: true }) },
      onPointerUp: () => {
        if (!st.current) return
        const { x, y } = cur.current; st.current = null; set({ x: 0, y: 0, on: false })
        if (Math.abs(x) < 6 && Math.abs(y) < 6) return onDecide('tap')
        if (x > 110) onDecide('right'); else if (x < -110) onDecide('left'); else if (y < -110) onDecide('up')
      },
      onPointerCancel: () => { st.current = null; set({ x: 0, y: 0, on: false }) },
    },
  }
}

export const cardStyle = (d, exit) => {
  if (exit) { const m = { left: [-700, 0, -25], right: [700, 0, 25], up: [0, -800, 0] }[exit]; return { transform: `translate(${m[0]}px,${m[1]}px) rotate(${m[2]}deg)`, transition: 'transform .26s ease-in', opacity: 0.2 } }
  return { transform: `translate(${d.x}px,${d.y}px) rotate(${d.x / 18}deg)`, transition: d.on ? 'none' : 'transform .25s' }
}

export default function SwipeDiscover() {
  const { sessions, saved, toggleSave, go, say } = useApp()
  const deck = sessions.filter((s) => s.status === 'open')
  const [i, setI] = useState(0)
  const [hist, setHist] = useState([])
  const [exit, setExit] = useState(null)
  const [preview, setPreview] = useState(null)
  const s = deck[i]
  const next = deck[i + 1]

  const decide = (dir) => {
    if (!s || exit) return
    if (dir === 'tap') return setPreview(s.id)
    if (dir === 'up') return go('/session/' + s.id)
    setExit(dir)
    setTimeout(() => {
      setExit(null)
      if (dir === 'right') { setHist((h) => [...h, { i, a: 'interested' }]); setPreview(s.id); return }
      if (dir === 'save') { if (!saved.includes(s.id)) toggleSave(s.id) }
      setHist((h) => [...h, { i, a: dir }])
      setI((n) => n + 1)
    }, 260)
  }
  const { d, bind } = useDrag(decide, !!exit)
  const undo = () => {
    const last = hist[hist.length - 1]; if (!last) return
    setHist((h) => h.slice(0, -1)); setI(last.i)
    if (last.a === 'save' && saved.includes(deck[last.i].id)) toggleSave(deck[last.i].id)
    say('Undid your last swipe')
  }
  const closePreview = () => { setPreview(null); setI((n) => n + 1) }
  const stamp = (k) => Math.min(1, Math.max(0, (k === 'up' ? -d.y : k === 'int' ? d.x : -d.x) / 100))

  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        <button className="icon-btn" aria-label="Back to Discover" onClick={() => go('/discover')}><ArrowLeft size={20} /></button>
        <div><h1 className="display" style={{ fontSize: 26 }}>Swipe Discover</h1><div className="small muted">Sessions only. People live in Connect.</div></div>
      </div>
      <div className="swipe-wrap">
        {!s ? (
          <div style={{ width: 'min(440px,100%)' }}><StateBlock icon={PartyPopper} title="You have seen everything nearby" text="New sessions show up all day. Check back soon, or start your own." action={<div className="row"><Btn variant="secondary" onClick={() => { setI(0); setHist([]) }}>Start over</Btn><Btn onClick={() => go('/create')}>Host a session</Btn></div>} /></div>
        ) : (
          <>
            <div className="deck">
              {next && <div className="swipe-card behind"><div className="photo" style={!next.img ? { background: 'var(--elev)' } : undefined}>{next.img && <img src={next.img} alt="" />}</div></div>}
              <article className="swipe-card" style={cardStyle(d, exit)} {...bind} aria-label={`Session: ${s.title}. Swipe right to show interest, left to pass, up for details.`}>
                <Cover s={s} />
                <div className="photo" style={{ background: 'none' }} />
                <span className="stamp pass" style={{ opacity: stamp('pass') || (exit === 'left' ? 1 : 0) }}>PASS</span>
                <span className="stamp int" style={{ opacity: stamp('int') || (exit === 'right' ? 1 : 0) }}>INTERESTED</span>
                <span className="stamp up" style={{ opacity: stamp('up') }}>DETAILS</span>
                <div className="swipe-info">
                  <div className="row wrap" style={{ gap: 6 }}><span className="tag">{s.cat}</span>{s.when === 'now' && <span className="tag coral">Now</span>}</div>
                  <h2 className="display">{s.title}</h2>
                  <div className="meta" style={{ color: 'var(--ivory)' }}>
                    <span><MapPin size={14} />{s.area}</span><span><Clock size={14} />{s.time}</span>
                    <span><Users size={14} />{s.going}/{s.cap}</span><span><Wallet size={14} />{s.budget}</span>
                  </div>
                  <p className="small" style={{ color: '#d8d1e0', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{s.desc}</p>
                  <div className="row" style={{ gap: 8 }}><Avatar id={s.host} size={28} /><span className="small" style={{ fontWeight: 700 }}>Hosted by {PEOPLE[s.host].display}</span>{PEOPLE[s.host].verified && <Verified />}</div>
                </div>
              </article>
            </div>
            <div className="controls">
              <button className="ctl pass" aria-label="Pass" onClick={() => decide('left')}><X size={28} /></button>
              <button className="ctl sm undo" aria-label="Undo last swipe" disabled={!hist.length} onClick={undo}><Undo2 size={22} /></button>
              <button className="ctl sm save" aria-label="Save session" onClick={() => decide('save')}><Bookmark size={22} /></button>
              <button className="ctl int" aria-label="Interested" onClick={() => decide('right')}><Heart size={30} /></button>
            </div>
            <div className="hint hide-m"><span>← Pass</span><span>↑ Details</span><span>Interested →</span><span>Tap to preview</span></div>
            <p className="small muted center" style={{ maxWidth: 360 }}>Swiping right only shows interest. You choose whether to join after the preview.</p>
          </>
        )}
      </div>
      {preview && <Sheet title="Session preview" big onClose={closePreview}><SessionView id={preview} onClose={closePreview} /></Sheet>}
    </>
  )
}
