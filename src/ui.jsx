import { useEffect } from 'react'
import { ShieldCheck, X, Image as ImageIcon, Utensils, Gamepad2, Trees, Music, Dumbbell, Camera, Film, Palette, Plane, Cpu, Moon, BookOpen, Mountain, Trophy, Sparkles } from 'lucide-react'
import { CATEGORIES, PEOPLE } from './data.js'

export const CAT_ICON = { Music, Food: Utensils, Gaming: Gamepad2, Sports: Trophy, Outdoor: Trees, Movies: Film, Art: Palette, Travel: Plane, Fitness: Dumbbell, Technology: Cpu, Photography: Camera, Nightlife: Moon, Learning: BookOpen, Adventure: Mountain, Exploring: Sparkles }
export const catHue = (c) => (CATEGORIES.find((x) => x.id === c) || { hue: 270 }).hue

export const Wordmark = () => <div className="wordmark">MZ<b>I</b>NGER</div>

export function Btn({ variant = 'primary', size, block, className = '', ...p }) {
  return <button {...p} className={`btn btn-${variant} ${size ? 'btn-' + size : ''} ${block ? 'btn-block' : ''} ${className}`} />
}

export function Chip({ on, children, ...p }) {
  return <button {...p} aria-pressed={!!on} className={`chip ${on ? 'on' : ''}`}>{children}</button>
}

export function Avatar({ id, size = 40, ring }) {
  const p = PEOPLE[id] || { display: '?', hue: 270 }
  const name = p.display || p.name
  return (
    <div className="avatar" aria-label={name} style={{ width: size, height: size, fontSize: size * 0.4, background: `linear-gradient(145deg,hsl(${p.hue} 80% 70%),hsl(${(p.hue + 40) % 360} 70% 55%))`, boxShadow: ring ? '0 0 0 2px var(--lime)' : undefined }}>
      {name[0]}
    </div>
  )
}

export function Avatars({ ids, size = 28, max = 5 }) {
  return (
    <div className="avatars">
      {ids.slice(0, max).map((i) => <Avatar key={i} id={i} size={size} />)}
      {ids.length > max && <div className="avatar" style={{ width: size, height: size, fontSize: 11, background: 'var(--elev)', color: 'var(--ivory)' }}>+{ids.length - max}</div>}
    </div>
  )
}

export const Verified = ({ label = 'Verified' }) => <span className="verified"><ShieldCheck size={14} />{label}</span>

export function Cover({ s, children }) {
  const h = catHue(s.cat)
  const Ico = CAT_ICON[s.cat] || Sparkles
  return (
    <div className="cover" style={s.img ? undefined : { background: `linear-gradient(140deg,hsl(${h} 70% 38%),hsl(${(h + 50) % 360} 60% 22%))` }}>
      {s.img ? <img src={s.img} alt={`${s.title} cover`} loading="lazy" /> : <Ico size={64} color="rgba(245,240,232,.5)" strokeWidth={1.5} />}
      {children}
    </div>
  )
}

export function StateBlock({ icon: Ico, title, text, action, tone = 'var(--lav)' }) {
  return (
    <div className="stateblock" role="status">
      <div className="bubble"><Ico size={28} color={tone} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
      {action}
    </div>
  )
}

export function Sheet({ title, onClose, children, big }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`sheet ${big ? 'big' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="grab" />
        <div className="sheet-head">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <div className="sheet-body">{children}</div>
      </div>
    </div>
  )
}

export function Toggle({ on, onChange, label }) {
  return <button role="switch" aria-checked={on} aria-label={label} className={`toggle ${on ? 'on' : ''}`} onClick={() => onChange(!on)} />
}

export function Seg({ value, options, onChange }) {
  return <div className="seg" role="tablist">{options.map((o) => <button key={o} className={value === o ? 'on' : ''} onClick={() => onChange(o)}>{o}</button>)}</div>
}

export const SkeletonCard = () => (
  <div className="scard" style={{ cursor: 'default' }} aria-hidden>
    <div className="skel" style={{ aspectRatio: '16/10', borderRadius: 0 }} />
    <div className="body"><div className="skel" style={{ height: 22, width: '70%' }} /><div className="skel" style={{ height: 14, width: '90%' }} /><div className="skel" style={{ height: 14, width: '50%' }} /><div className="skel" style={{ height: 6 }} /></div>
  </div>
)

export const Photo = ImageIcon
