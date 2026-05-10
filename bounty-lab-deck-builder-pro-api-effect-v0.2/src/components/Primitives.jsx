import { ChevronRight, ShieldAlert, Sparkles } from 'lucide-react'

export function AppHeader({ title, subtitle, action, onProfile }) {
  return (
    <header className="sticky top-0 z-30 -mx-4 border-b border-white/5 bg-ink/82 px-4 pb-3 pt-3 backdrop-blur-2xl sm:-mx-6 sm:px-6">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Bounty Lab</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-paper">{title}</h1>
          {subtitle ? <p className="mt-1 text-sm leading-5 text-muted">{subtitle}</p> : null}
        </div>
        {action ? (
          action
        ) : (
          <button
            type="button"
            onClick={onProfile}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-elevated text-sm font-black text-gold shadow-glow"
            aria-label="Open profile"
          >
            BL
          </button>
        )}
      </div>
    </header>
  )
}

export function Card({ children, className = '', elevated = false }) {
  return (
    <section
      className={`relative overflow-hidden rounded-[1.65rem] border border-white/10 ${
        elevated ? 'bg-elevated/92' : 'bg-surface/82'
      } p-4 shadow-glow backdrop-blur-xl ${className}`}
    >
      {children}
    </section>
  )
}

export function HeroCard({ eyebrow, title, body, cta, onClick, icon: Icon = Sparkles }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group card-sheen relative w-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-elevated via-surface to-ink p-4 text-left shadow-glow transition duration-200 active:scale-[0.99]"
    >
      <div className="map-lines" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-[0.68rem] font-black uppercase tracking-[0.18em] text-gold">
            <Icon className="h-3.5 w-3.5" />
            {eyebrow}
          </div>
          <h3 className="text-lg font-black tracking-tight text-paper">{title}</h3>
          <p className="mt-1 text-sm leading-5 text-muted">{body}</p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-black text-cyan">
            {cta} <ChevronRight className="h-4 w-4 transition group-active:translate-x-0.5" />
          </p>
        </div>
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </button>
  )
}

export function StatPill({ label, value, tone = 'cyan' }) {
  const tones = {
    cyan: 'border-cyan/20 bg-cyan/10 text-cyan',
    gold: 'border-gold/25 bg-gold/10 text-gold',
    success: 'border-success/25 bg-success/10 text-success',
    warning: 'border-warning/25 bg-warning/10 text-warning',
    danger: 'border-danger/25 bg-danger/10 text-danger',
    muted: 'border-white/10 bg-white/5 text-muted'
  }

  return (
    <div className={`rounded-2xl border px-3 py-2 ${tones[tone]}`}>
      <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] opacity-80">{label}</p>
      <p className="mt-0.5 text-base font-black text-paper">{value}</p>
    </div>
  )
}

export function ScoreBadge({ score, label = 'Score' }) {
  const tone = score >= 80 ? 'text-success' : score >= 65 ? 'text-gold' : score >= 50 ? 'text-warning' : 'text-danger'
  return (
    <div className="grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-ink/70 shadow-gold">
      <div className="text-center">
        <p className={`text-2xl font-black leading-none ${tone}`}>{score}</p>
        <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">{label}</p>
      </div>
    </div>
  )
}

export function Chip({ children, active = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full border px-3 py-2 text-sm font-bold transition ${
        active ? 'border-gold/40 bg-gold/15 text-gold' : 'border-white/10 bg-white/5 text-muted active:bg-white/10'
      }`}
    >
      {children}
    </button>
  )
}

export function EmptyState({ title, body }) {
  return (
    <div className="rounded-[1.4rem] border border-dashed border-white/12 bg-white/[0.03] p-5 text-center">
      <ShieldAlert className="mx-auto h-8 w-8 text-muted" />
      <h3 className="mt-3 text-base font-black text-paper">{title}</h3>
      <p className="mt-1 text-sm leading-5 text-muted">{body}</p>
    </div>
  )
}

export function FieldLabel({ children }) {
  return <label className="text-xs font-black uppercase tracking-[0.18em] text-muted">{children}</label>
}
