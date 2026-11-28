import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { SESSIONS, BROADCASTS, CONVOS, NOTIFS, PEOPLE } from './data.js'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/welcome'
  const [path] = raw.split('?')
  const parts = path.split('/').filter(Boolean)
  return { path: '/' + parts.join('/'), name: parts[0] || 'welcome', id: parts[1] }
}

export function AppProvider({ children }) {
  const [route, setRoute] = useState(parseHash())
  useEffect(() => {
    const on = () => setRoute(parseHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const go = useCallback((p) => { window.location.hash = p }, [])

  const [sessions, setSessions] = useState(SESSIONS)
  const [saved, setSaved] = useState(['s2', 's3', 's10', 's11', 's12'])
  const [joins, setJoins] = useState({ s7: 'joined' })
  const [broadcasts, setBroadcasts] = useState(BROADCASTS)
  const [mine, setMine] = useState(null) // my active broadcast
  const [connected, setConnected] = useState({})
  const [matches, setMatches] = useState([])
  const [convos, setConvos] = useState(CONVOS)
  const [notifs, setNotifs] = useState(NOTIFS)
  const [toast, setToast] = useState(null)
  const [report, setReport] = useState(null)
  const [online, setOnline] = useState(true)
  const [match, setMatch] = useState(null)
  const [profile, setProfile] = useState({ ...PEOPLE.me })
  const [prefs, setPrefs] = useState({ location: 'Westlands', interests: ['Gaming', 'Food', 'Music'], intents: ['people', 'activities'] })
  const [blocked, setBlocked] = useState([])

  const say = useCallback((msg) => {
    setToast(msg)
    clearTimeout(window.__t)
    window.__t = setTimeout(() => setToast(null), 2600)
  }, [])

  const value = useMemo(() => ({
    route, go, sessions, setSessions, saved, joins, broadcasts, mine, connected, matches, convos, notifs, toast, report, online, match, profile, prefs, blocked,
    setProfile, setPrefs, setReport, setOnline, setMatch, setNotifs, say,
    getSession: (id) => sessions.find((s) => s.id === id),
    toggleSave: (id) => setSaved((s) => { const has = s.includes(id); say(has ? 'Removed from saved' : 'Saved for later'); return has ? s.filter((x) => x !== id) : [id, ...s] }),
    join: (id) => {
      const s = sessions.find((x) => x.id === id)
      const state = s.join === 'open' ? 'joined' : 'requested'
      setJoins((j) => ({ ...j, [id]: state }))
      if (state === 'joined') setSessions((all) => all.map((x) => x.id === id ? { ...x, going: x.going + 1, people: [...x.people, 'me'] } : x))
      return state
    },
    leave: (id) => { setJoins((j) => { const n = { ...j }; delete n[id]; return n }); setSessions((all) => all.map((x) => x.id === id && x.people.includes('me') ? { ...x, going: x.going - 1, people: x.people.filter((p) => p !== 'me') } : x)); say('You left the session') },
    addSession: (s) => setSessions((all) => [s, ...all]),
    setBroadcasts, setMine,
    connect: (id) => { setConnected((c) => ({ ...c, [id]: true })); say('Request sent. They will see it in Connect.') },
    addMatch: (pid) => {
      setMatches((m) => (m.includes(pid) ? m : [...m, pid]))
      setConvos((c) => c.some((x) => x.with === pid) ? c : [{ id: 'c-' + pid, type: 'direct', with: pid, online: true, unread: 0, time: 'now', messages: [] }, ...c])
    },
    send: (cid, text) => setConvos((all) => all.map((c) => c.id === cid ? { ...c, time: 'now', messages: [...c.messages, { from: 'me', text, t: 'Now' }] } : c)),
    markRead: (cid) => setConvos((all) => all.map((c) => c.id === cid ? { ...c, unread: 0 } : c)),
    block: (pid) => { setBlocked((b) => [...b, pid]); say('Blocked. They can no longer contact you.') },
  }), [route, go, sessions, saved, joins, broadcasts, mine, connected, matches, convos, notifs, toast, report, online, match, profile, prefs, blocked, say])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const person = (id) => PEOPLE[id]
