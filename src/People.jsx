import { useState } from 'react'
import { X, Heart, User, MapPin, Flag, Ban, ArrowLeft, UsersRound } from 'lucide-react'
import { useApp } from './store.jsx'
import { DECK_PEOPLE, PEOPLE } from './data.js'
import { Avatar, Btn, Sheet, StateBlock, Verified } from './ui.jsx'
import { useDrag, cardStyle } from './Swipe.jsx'
import { Header } from './Discover.jsx'

const LIKES_YOU = ['alex', 'njeri', 'mwende']

export function ProfileSheet({ id, onClose, actions }) {
  const { profile, setReport } = useApp()
  const p = PEOPLE[id]
  const shared = p.interests.filter((i) => profile.interests.includes(i))
  return (
    <Sheet title="Profile" onClose={onClose}>
      <div className="col" style={{ gap: 16 }}>
        <div className="row"><Avatar id={id} size={72} />
          <div><h2 className="display">{p.display}, {p.age}</h2><div className="muted row" style={{ gap: 6 }}><MapPin size={14} />{p.area}</div>{p.verified ? <Verified label="Verified profile" /> : <span className="xs muted">Not yet verified</span>}</div></div>
        <p>{p.bio}</p>
        <div><div className="small muted" style={{ fontWeight: 700, marginBottom: 6 }}>Shared interests</div><div className="row wrap" style={{ gap: 6 }}>{(shared.length ? shared : p.interests.slice(0, 2)).map((i) => <span key={i} className="tag lime">{i}</span>)}</div></div>
        {p.intents && <div><div className="small muted" style={{ fontWeight: 700, marginBottom: 6 }}>Looking for</div><div className="row wrap" style={{ gap: 6 }}>{p.intents.map((i) => <span key={i} className="tag">{i}</span>)}</div></div>}
        {actions}
        <div className="row">
          <Btn variant="ghost" size="sm" onClick={() => { onClose(); setReport({ type: 'user', id, name: p.display }) }}><Flag size={16} />Report</Btn>
          <Btn variant="ghost" size="sm" onClick={() => { onClose(); setReport({ type: 'block', id, name: p.display }) }}><Ban size={16} />Block</Btn>
        </div>
      </div>
    </Sheet>
  )
}

export default function People() {
  const { profile, setMatch, addMatch, go, blocked, say, matches } = useApp()
  const deck = DECK_PEOPLE.filter((id) => !blocked.includes(id))
  const [i, setI] = useState(0)
  const [exit, setExit] = useState(null)
  const [view, setView] = useState(null)
  const [busy, setBusy] = useState(false)
  const id = deck[i]
  const p = id && PEOPLE[id]

  const decide = (dir) => {
    if (!p || exit) return
    if (dir === 'tap' || dir === 'up') return setView(id)
    setExit(dir)
    setTimeout(() => {
      setExit(null); setI((n) => n + 1)
      if (dir === 'right') {
        if (LIKES_YOU.includes(id)) { addMatch(id); setMatch(id) } else say(`Interest sent to ${p.display}. We will tell you if it is mutual.`)
      }
    }, 260)
  }
  const { d, bind } = useDrag(decide, !!exit)
  const shared = p ? p.interests.filter((x) => profile.interests.includes(x)) : []

  return (
    <>
      <Header title="People near you" sub="People Discovery" />
      <p className="muted" style={{ marginTop: -12, marginBottom: 16 }}>Separate from sessions. Mutual interest creates a match, and only then can you chat. No contact details are shared.</p>
      <div className="swipe-wrap">
        {busy ? null : !p ? (
          <div style={{ width: 'min(440px,100%)' }}><StateBlock icon={UsersRound} title={matches.length ? 'No more people for now' : 'No matches yet'} text="We will show you more people as they join near you. In the meantime, join a session to meet people in person." action={<div className="row"><Btn variant="secondary" onClick={() => setI(0)}>Review again</Btn><Btn onClick={() => go('/discover')}>Browse sessions</Btn></div>} /></div>
        ) : (
          <>
            <div className="deck">
              <article className="swipe-card people-card" style={{ ...cardStyle(d, exit), '--c1': `hsl(${p.hue} 75% 62%)`, '--c2': `hsl(${(p.hue + 60) % 360} 60% 30%)` }} {...bind} aria-label={`${p.display}, ${p.age}. Swipe right if interested.`}>
                <div className="photo"><span className="initial">{p.display[0]}</span></div>
                <span className="stamp pass" style={{ opacity: Math.min(1, Math.max(0, -d.x / 100)) }}>PASS</span>
                <span className="stamp int" style={{ opacity: Math.min(1, Math.max(0, d.x / 100)) }}>INTERESTED</span>
                <div className="swipe-info">
                  <div className="row between"><h2 className="display">{p.display}, {p.age}</h2>{p.verified && <Verified label="Verified" />}</div>
                  <div className="meta" style={{ color: 'var(--ivory)' }}><span><MapPin size={14} />{p.area}</span></div>
                  <p>{p.bio}</p>
                  <div className="row wrap" style={{ gap: 6 }}>{(shared.length ? shared : p.interests.slice(0, 3)).map((x) => <span key={x} className="tag lime">{x}</span>)}</div>
                  <div className="row wrap" style={{ gap: 6 }}>{(p.intents || []).map((x) => <span key={x} className="tag">{x}</span>)}</div>
                </div>
              </article>
            </div>
            <div className="controls">
              <button className="ctl pass" aria-label="Pass" onClick={() => decide('left')}><X size={28} /></button>
              <button className="ctl sm save" aria-label="View profile" onClick={() => setView(id)}><User size={22} /></button>
              <button className="ctl int" aria-label="Interested" onClick={() => decide('right')}><Heart size={30} /></button>
            </div>
          </>
        )}
      </div>
      {view && <ProfileSheet id={view} onClose={() => setView(null)} actions={<div className="row"><Btn variant="secondary" className="grow" onClick={() => { setView(null); decide('left') }}>Pass</Btn><Btn className="grow" onClick={() => { setView(null); decide('right') }}><Heart size={18} />Interested</Btn></div>} />}
    </>
  )
}

export function MatchOverlay() {
  const { match, setMatch, go, convos } = useApp()
  if (!match) return null
  const p = PEOPLE[match]
  const c = convos.find((x) => x.with === match)
  return (
    <div className="match" role="dialog" aria-label="New match">
      <div className="row" style={{ gap: 0 }}><Avatar id="me" size={108} ring /><div style={{ marginLeft: -22 }}><Avatar id={match} size={108} ring /></div></div>
      <h1 className="display" style={{ fontSize: 44 }}>It's a match! 👀</h1>
      <p className="muted" style={{ fontSize: 18 }}>Looks like you and {p.display} might get along.</p>
      <div className="col" style={{ width: 'min(340px,100%)' }}>
        <Btn className="btn-lg" onClick={() => { setMatch(null); go('/chat/' + (c?.id || 'c-' + match)) }}>Say Hello</Btn>
        <Btn variant="ghost" onClick={() => setMatch(null)}>Keep exploring</Btn>
      </div>
      <p className="xs muted">No phone numbers or addresses are shared. Meet somewhere public first.</p>
    </div>
  )
}
