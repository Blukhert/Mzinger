import { useState } from 'react'
import { CheckCircle2, ShieldCheck, MapPin, Users, Eye, Phone } from 'lucide-react'
import { useApp } from './store.jsx'
import { Btn, Sheet } from './ui.jsx'

const REASONS = ['Harassment or bullying', 'Fake profile or impersonation', 'Unsafe or inappropriate behaviour', 'Spam or scam', 'Misleading session details', 'Something else']

export function SafetyTips() {
  const tips = [[MapPin, 'Meet in public', 'Choose busy, well-lit places for a first meetup.'], [Users, 'Tell someone', 'Share where you are going and who with.'], [Eye, 'Trust your gut', 'Leave any time if something feels off.'], [ShieldCheck, 'Check the badge', 'Verified means identity was actually confirmed.'], [Phone, 'Keep it in the app', 'Do not share your number or exact address early.']]
  return (
    <div className="col">
      {tips.map(([I, t, d]) => (
        <div key={t} className="row" style={{ alignItems: 'flex-start' }}>
          <div className="opt" style={{ width: 40, height: 40, padding: 0, justifyContent: 'center', flex: 'none', color: 'var(--lime)' }}><I size={18} /></div>
          <div><b>{t}</b><div className="small muted">{d}</div></div>
        </div>
      ))}
      <p className="small muted">Emergency in Kenya: call 999 or 112.</p>
    </div>
  )
}

export default function SafetySheet() {
  const { report, setReport, block } = useApp()
  const [reason, setReason] = useState('')
  const [more, setMore] = useState('')
  const [done, setDone] = useState(false)
  if (!report) return null
  const close = () => { setReport(null); setReason(''); setMore(''); setDone(false) }

  if (report.type === 'safety') return <Sheet title="Safety information" onClose={close}><SafetyTips /><Btn block style={{ marginTop: 16 }} onClick={close}>Got it</Btn></Sheet>

  if (report.type === 'block') {
    return (
      <Sheet title={`Block ${report.name}?`} onClose={close}>
        <div className="col">
          <p className="muted">They will not be able to message you, see your broadcasts or join your sessions. They will not be told that you blocked them.</p>
          <Btn variant="danger" onClick={() => { block(report.id); close() }}>Block {report.name}</Btn>
          <Btn variant="secondary" onClick={close}>Cancel</Btn>
        </div>
      </Sheet>
    )
  }

  if (report.type === 'confirm') {
    return (
      <Sheet title={report.title} onClose={close}>
        <div className="col">
          <p className="muted">{report.text}</p>
          <Btn variant="danger" onClick={() => { report.onConfirm(); close() }}>{report.cta}</Btn>
          <Btn variant="secondary" onClick={close}>Keep it</Btn>
        </div>
      </Sheet>
    )
  }

  if (done) {
    return (
      <Sheet title="Report received" onClose={close}>
        <div className="success"><div className="big"><CheckCircle2 size={44} /></div>
          <h3>Thank you for telling us</h3>
          <p className="muted">Our safety team will review this within 24 hours. You will not be identified to the person you reported.</p>
          <Btn onClick={close}>Done</Btn></div>
      </Sheet>
    )
  }

  return (
    <Sheet title={`Report ${report.type === 'session' ? 'session' : 'user'}`} onClose={close}>
      <div className="col">
        <p className="muted">Tell us what happened with <b style={{ color: 'var(--ivory)' }}>{report.name}</b>. If you are in immediate danger, call 999.</p>
        <div className="col" style={{ gap: 8 }} role="radiogroup" aria-label="Reason">
          {REASONS.map((r) => <button key={r} role="radio" aria-checked={reason === r} className={`opt ${reason === r ? 'on' : ''}`} onClick={() => setReason(r)}>{r}</button>)}
        </div>
        <div className="field"><label htmlFor="more">Anything else we should know? (optional)</label><textarea id="more" className="input" value={more} onChange={(e) => setMore(e.target.value)} /></div>
        <Btn disabled={!reason} onClick={() => setDone(true)}>Submit report</Btn>
        {report.type === 'user' && <Btn variant="ghost" onClick={() => setReport({ type: 'block', id: report.id, name: report.name })}>Block instead</Btn>}
      </div>
    </Sheet>
  )
}
