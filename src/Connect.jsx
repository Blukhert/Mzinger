import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Send, Paperclip, MoreVertical, Flag, Ban, Info, MessageCircle, UsersRound, CheckCheck, WifiOff, Heart } from 'lucide-react'
import { useApp } from './store.jsx'
import { PEOPLE } from './data.js'
import { Avatar, Avatars, Btn, Seg, StateBlock, Verified, Sheet } from './ui.jsx'
import { Header } from './Discover.jsx'

const nameOf = (c, sessions) => (c.type === 'direct' ? PEOPLE[c.with].display : sessions.find((s) => s.id === c.session)?.title)

export default function Connect({ chatId }) {
  const { convos, sessions, go, matches, blocked } = useApp()
  const [tab, setTab] = useState('Direct')
  const list = convos.filter((c) => (tab === 'Direct' ? c.type === 'direct' && !blocked.includes(c.with) : c.type === 'group'))
  const open = convos.find((c) => c.id === chatId)

  return (
    <>
      <div className={open ? 'hide-m' : ''}><Header title="Connect" sub="Messages" /></div>
      <div className="chatgrid">
        <div className={`card pad-s col listpane ${open ? 'hidden-m' : ''}`} style={{ overflow: 'auto', alignContent: 'start', gap: 8 }}>
          <Seg value={tab} options={['Direct', 'Session chats']} onChange={setTab} />
          {matches.length > 0 && tab === 'Direct' && <div className="row" style={{ gap: 6 }}><Heart size={14} color="var(--coral)" /><span className="xs muted">{matches.length} new match{matches.length > 1 ? 'es' : ''}</span></div>}
          {list.length ? list.map((c) => (
            <button key={c.id} className={`convo ${chatId === c.id ? 'on' : ''}`} onClick={() => go('/chat/' + c.id)}>
              {c.type === 'direct' ? <Avatar id={c.with} size={48} /> : <Avatars ids={sessions.find((s) => s.id === c.session).people} size={30} max={2} />}
              <div className="grow"><div className="row between"><b>{nameOf(c, sessions)}</b><span className="xs muted">{c.time}</span></div>
                <div className="row between"><span className="small muted" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.messages.at(-1)?.text || 'Say hello 👋'}</span>{c.unread > 0 && <span className="unread">{c.unread}</span>}</div></div>
            </button>
          )) : <StateBlock icon={MessageCircle} title="No conversations yet" text={tab === 'Direct' ? 'Match with someone in People Discovery, or Connect with a broadcast, to start chatting.' : 'Join a session and its group chat shows up here.'} action={<Btn onClick={() => go(tab === 'Direct' ? '/people' : '/discover')}>{tab === 'Direct' ? 'Find people' : 'Browse sessions'}</Btn>} />}
        </div>
        {open ? <Chat c={open} /> : <div className="card hide-m" style={{ display: 'grid', placeItems: 'center' }}><StateBlock icon={MessageCircle} title="Pick a conversation" text="Your chats and session group chats live here." /></div>}
      </div>
    </>
  )
}

function Chat({ c }) {
  const { sessions, go, send, markRead, setReport, online, setOnline, say } = useApp()
  const [txt, setTxt] = useState('')
  const [loading, setLoading] = useState(true)
  const [menu, setMenu] = useState(false)
  const end = useRef()
  const s = c.type === 'group' ? sessions.find((x) => x.id === c.session) : null
  const p = c.type === 'direct' ? PEOPLE[c.with] : null
  useEffect(() => { setLoading(true); markRead(c.id); const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t) }, [c.id])
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }) }, [c.messages.length, loading])
  const submit = (e) => { e.preventDefault(); if (!txt.trim()) return; send(c.id, txt.trim()); setTxt('') }
  const last = c.messages.at(-1)

  return (
    <div className="card chatpane">
      <div className="row" style={{ padding: 12, borderBottom: '1px solid var(--border)' }}>
        <button className="icon-btn show-m" aria-label="Back to conversations" onClick={() => go('/connect')}><ArrowLeft size={20} /></button>
        {p ? <Avatar id={c.with} size={44} /> : <Avatars ids={s.people} size={30} max={2} />}
        <div className="grow"><b>{p ? p.display : s.title}</b>
          <div className="xs muted row" style={{ gap: 6 }}>{p ? <>{c.online ? <><i style={{ width: 8, height: 8, borderRadius: 4, background: 'var(--ok)' }} />Online</> : 'Offline'}{p.verified && <Verified />}</> : <>{s.going} people · <span className={`tag ${s.status === 'open' ? 'lime' : 'err'}`} style={{ padding: '0 8px' }}>{s.status === 'open' ? s.time : s.status}</span></>}</div></div>
        {s && <button className="icon-btn" aria-label="Session information" onClick={() => go('/session/' + s.id)}><Info size={20} /></button>}
        <button className="icon-btn" aria-label="More options" onClick={() => setMenu(true)}><MoreVertical size={20} /></button>
      </div>
      {!online && <div className="banner" style={{ background: 'rgba(255,98,110,.12)', color: 'var(--err)', margin: 8 }} role="alert"><WifiOff size={16} />Connection lost. Messages will send when you're back.<Btn size="sm" variant="secondary" style={{ marginLeft: 'auto' }} onClick={() => setOnline(true)}>Retry</Btn></div>}
      <div className="msgs">
        {loading ? [60, 40, 70, 50].map((w, i) => <div key={i} className="skel" style={{ height: 40, width: w + '%', alignSelf: i % 2 ? 'flex-end' : 'flex-start', borderRadius: 18 }} />) : c.messages.length ? c.messages.map((m, i) => (
          <div key={i} className={`bub ${m.from === 'me' ? 'out' : 'in'}`}>
            {c.type === 'group' && m.from !== 'me' && <b className="xs" style={{ color: 'var(--lav)', display: 'block' }}>{PEOPLE[m.from].display}</b>}
            {m.text}<small>{m.t}{m.from === 'me' && i === c.messages.length - 1 && <> · <CheckCheck size={11} style={{ verticalAlign: -1 }} /> Sent</>}</small>
          </div>)) : <StateBlock icon={MessageCircle} title="It's a match. Say hello" text="Break the ice with a question about a shared interest. Keep personal details private until you're comfortable." />}
        <div ref={end} />
      </div>
      <form className="composer" onSubmit={submit}>
        <button type="button" className="icon-btn" aria-label="Attach" onClick={() => say('Attachments are not wired up in this prototype')}><Paperclip size={20} /></button>
        <input className="input" placeholder="Message" aria-label="Message" value={txt} onChange={(e) => setTxt(e.target.value)} />
        <button className="icon-btn" aria-label="Send" type="submit" style={{ background: 'var(--lime)', color: '#17131F', borderColor: 'var(--lime)' }}><Send size={18} /></button>
      </form>
      {menu && <Sheet title="Options" onClose={() => setMenu(false)}><div className="col">
        {s && <Btn variant="secondary" onClick={() => { setMenu(false); go('/session/' + s.id) }}><Info size={18} />Session information</Btn>}
        <Btn variant="secondary" onClick={() => { setMenu(false); setReport(p ? { type: 'user', id: c.with, name: p.display } : { type: 'session', id: s.id, name: s.title }) }}><Flag size={18} />Report {p ? 'user' : 'session'}</Btn>
        {p && <Btn variant="danger" onClick={() => { setMenu(false); setReport({ type: 'block', id: c.with, name: p.display }) }}><Ban size={18} />Block {p.display}</Btn>}
        <Btn variant="ghost" onClick={() => { setMenu(false); setReport({ type: 'safety' }) }}>Safety information</Btn></div></Sheet>}
    </div>
  )
}
