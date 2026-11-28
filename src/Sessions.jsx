import { useState } from 'react'
import { MapPin, Clock, Users, Wallet, Bookmark, BookmarkCheck, CheckCircle2, Lock, ShieldCheck, Flag, LogOut, Info, XCircle, Hourglass, MessageCircle } from 'lucide-react'
import { useApp } from './store.jsx'
import { PEOPLE } from './data.js'
import { Avatar, Avatars, Btn, Cover, Verified } from './ui.jsx'

export const joinLabel = { open: 'Anyone can join', approval: 'Host approval', private: 'Private session' }

export function SessionCard({ s, onOpen }) {
  const { saved, toggleSave, go } = useApp()
  const host = PEOPLE[s.host]
  const pct = Math.min(100, (s.going / s.cap) * 100)
  const open = onOpen || (() => go('/session/' + s.id))
  return (
    <article className="scard" onClick={open} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && open()}>
      <Cover s={s}>
        <div className="badges">
          <span className="pill-on">{s.when === 'now' ? <><i className="live-dot" />Happening now</> : s.cat}</span>
          <button className="icon-btn" style={{ width: 36, height: 36, background: 'rgba(23,19,31,.78)' }} aria-label={saved.includes(s.id) ? 'Remove from saved' : 'Save session'} onClick={(e) => { e.stopPropagation(); toggleSave(s.id) }}>
            {saved.includes(s.id) ? <BookmarkCheck size={18} color="var(--lime)" /> : <Bookmark size={18} />}
          </button>
        </div>
      </Cover>
      <div className="body">
        <h3>{s.title}</h3>
        <div className="meta">
          <span><MapPin size={14} />{s.area}</span>
          <span><Clock size={14} />{s.time}</span>
          <span><Wallet size={14} />Approx. {s.budget}</span>
        </div>
        <div>
          <div className="row between small" style={{ marginBottom: 6 }}>
            <span className="row" style={{ gap: 6 }}><Users size={14} /><b>{s.going}/{s.cap} people</b></span>
            {s.status === 'full' ? <span className="tag coral">Full</span> : s.status === 'cancelled' ? <span className="tag err">Cancelled</span> : s.status === 'expired' ? <span className="tag">Expired</span> : <span className="muted">{s.cap - s.going} left</span>}
          </div>
          <div className={`bar ${s.status === 'full' ? 'full' : ''}`}><i style={{ width: pct + '%' }} /></div>
        </div>
        <div className="row between" style={{ marginTop: 'auto', paddingTop: 4 }}>
          <div className="row" style={{ gap: 8 }}>
            <Avatar id={s.host} size={30} />
            <div style={{ lineHeight: 1.2 }}>
              <div className="small" style={{ fontWeight: 700 }}>{host.display}</div>
              {host.verified ? <Verified label="Verified host" /> : <span className="xs muted">Host</span>}
            </div>
          </div>
          <span className="btn btn-secondary btn-sm">View Session</span>
        </div>
      </div>
    </article>
  )
}

export function SessionView({ id, onClose, overlay }) {
  const { getSession, joins, join, leave, saved, toggleSave, setReport, say, go, matches } = useApp()
  const s = getSession(id)
  const [phase, setPhase] = useState('view')
  const [msg, setMsg] = useState('')
  if (!s) return <p>Session not found.</p>
  const host = PEOPLE[s.host]
  const myState = joins[s.id]
  const dead = s.status !== 'open'
  const needsReq = s.join !== 'open'
  const cta = needsReq ? 'Request to Join' : 'Join Session'

  const submit = () => {
    setPhase('loading')
    setTimeout(() => { join(s.id); setPhase('done') }, 800)
  }

  if (phase === 'done') {
    return (
      <div className="success" role="status">
        <div className="big"><CheckCircle2 size={44} /></div>
        <h2 className="display" style={{ fontSize: 28 }}>{needsReq ? 'Join request sent' : "You're in"}</h2>
        <p className="muted" style={{ maxWidth: 400 }}>
          {needsReq ? `${host.display} usually replies within a few hours. We will notify you the moment they do.` : `You are going to ${s.title}. Say hi in the group chat and confirm how you are getting there.`}
        </p>
        <div className="notice info" style={{ textAlign: 'left', maxWidth: 440 }}><Info size={18} style={{ flex: 'none' }} /><span>First time meeting? Choose a public spot, tell a friend where you are going and trust your gut.</span></div>
        <div className="row wrap" style={{ justifyContent: 'center' }}>
          <Btn onClick={() => { onClose?.(); go('/connect') }}><MessageCircle size={18} />{needsReq ? 'Open Connect' : 'Open group chat'}</Btn>
          <Btn variant="secondary" onClick={() => { onClose ? onClose() : go('/discover') }}>Keep exploring</Btn>
        </div>
      </div>
    )
  }

  const cantJoin = dead || (s.going >= s.cap && !myState)
  const actions = (
    <div className="sticky-cta">
      {myState ? (
        <>
          <Btn variant="secondary" className="grow" onClick={() => leave(s.id)}><LogOut size={18} />{myState === 'requested' ? 'Withdraw request' : 'Leave session'}</Btn>
          <Btn className="grow" onClick={() => go('/connect')}><MessageCircle size={18} />Chat</Btn>
        </>
      ) : (
        <>
          <Btn className="grow btn-lg" disabled={cantJoin || phase === 'loading'} onClick={() => (needsReq ? setPhase('confirm') : submit())}>
            {phase === 'loading' ? 'Sending...' : dead ? 'Unavailable' : cantJoin ? 'Session full' : cta}
          </Btn>
          <Btn variant="secondary" className="btn-lg" aria-label="Save session" onClick={() => toggleSave(s.id)}>{saved.includes(s.id) ? <BookmarkCheck size={20} color="var(--lime)" /> : <Bookmark size={20} />}<span className="hide-m">{saved.includes(s.id) ? 'Saved' : 'Save Session'}</span></Btn>
        </>
      )}
    </div>
  )

  return (
    <div className="sv">
      <div className="col" style={{ gap: 16 }}>
        <Cover s={s}><div className="badges"><span className="pill-on">{s.when === 'now' ? <><i className="live-dot" />Happening now</> : s.cat}</span></div></Cover>
        <div>
          <h1 className="display" style={{ fontSize: 32, marginBottom: 8 }}>{s.title}</h1>
          <div className="row wrap" style={{ gap: 8 }}>
            <span className="tag">{s.cat}</span>
            <span className="tag lime">{joinLabel[s.join]}</span>
            {myState === 'joined' && <span className="tag ok">You are going</span>}
            {myState === 'requested' && <span className="tag warn">Request pending</span>}
          </div>
        </div>
        {s.status === 'full' && <div className="notice warn"><Hourglass size={20} /><span>This session is full. Save it and we will tell you if a space opens up.</span></div>}
        {s.status === 'cancelled' && <div className="notice err"><XCircle size={20} /><span>The host cancelled this session. Explore similar sessions nearby instead.</span></div>}
        {s.status === 'expired' && <div className="notice warn"><Clock size={20} /><span>This session has already taken place.</span></div>}
        <p style={{ fontSize: 16 }}>{s.desc}</p>
        {s.rules.length > 0 && (
          <div className="card pad-s">
            <h3 style={{ fontSize: 16, marginBottom: 8 }}>Session rules</h3>
            <ul style={{ paddingLeft: 18, display: 'grid', gap: 6 }}>{s.rules.map((r) => <li key={r} className="small">{r}</li>)}</ul>
          </div>
        )}
      </div>

      <div className="col" style={{ gap: 14 }}>
        <div className="kv">
          <div><small>When</small><b>{s.time}</b></div>
          <div><small>Where</small><b>{s.area}</b></div>
          <div><small>Approx. budget</small><b>{s.budget}</b></div>
          <div><small>Spaces left</small><b>{Math.max(0, s.cap - s.going)} of {s.cap}</b></div>
        </div>
        <div className="notice info"><MapPin size={18} style={{ flex: 'none' }} /><span><b>{s.place}.</b> Only the general area is public. The exact meeting point is shared in the chat after you join.</span></div>

        <div className="card pad-s col">
          <div className="row">
            <Avatar id={s.host} size={48} />
            <div className="grow">
              <div style={{ fontWeight: 800 }}>{host.name}</div>
              <div className="row small muted" style={{ gap: 8 }}>Host{host.verified ? <Verified label="Verified host" /> : <span>Not yet verified</span>}</div>
            </div>
          </div>
          <p className="small muted">{host.bio}</p>
        </div>

        <div className="card pad-s col">
          <div className="row between"><h3 style={{ fontSize: 16 }}>Who is going</h3><span className="small muted">{s.going} of {s.cap}</span></div>
          <Avatars ids={s.people} size={36} max={7} />
          <div className="col" style={{ gap: 4 }}>
            {s.people.slice(0, 3).map((p) => <div key={p} className="row small" style={{ gap: 8 }}><span>{PEOPLE[p].display}</span><span className="muted">{PEOPLE[p].area}</span>{PEOPLE[p].verified && <Verified />}</div>)}
          </div>
        </div>

        <div className="card pad-s">
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>Join requirements</h3>
          <ul style={{ paddingLeft: 18, display: 'grid', gap: 4 }} className="small muted">
            <li>18+ only, adult status confirmed at sign-up</li>
            <li>{s.join === 'open' ? 'No approval needed, join instantly' : s.join === 'approval' ? 'The host reviews each request' : 'Invite-only, the host picks who joins'}</li>
            <li>First meetup? Pick a public place and tell a friend</li>
          </ul>
        </div>

        <div className="row wrap">
          <Btn variant="ghost" size="sm" onClick={() => setReport({ type: 'session', id: s.id, name: s.title })}><Flag size={16} />Report session</Btn>
          <Btn variant="ghost" size="sm" onClick={() => setReport({ type: 'safety' })}><ShieldCheck size={16} />Safety info</Btn>
        </div>
        {actions}
      </div>

      {phase === 'confirm' && (
        <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && setPhase('view')}>
          <div className="sheet"><div className="grab" />
            <div className="sheet-head"><h3>Request to join</h3></div>
            <div className="sheet-body col">
              <p className="muted">{host.display} will review your request. A short hello helps.</p>
              <textarea className="input" placeholder={`Hi ${host.display}, I am keen to come because...`} value={msg} onChange={(e) => setMsg(e.target.value)} aria-label="Message to host" />
              <div className="row"><Btn variant="secondary" className="grow" onClick={() => setPhase('view')}>Back</Btn><Btn className="grow" onClick={submit}>Send request</Btn></div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
