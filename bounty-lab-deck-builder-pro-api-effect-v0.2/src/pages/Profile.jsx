import { ArrowLeft, Bell, ShieldCheck, SlidersHorizontal } from 'lucide-react'
import { Card, StatPill } from '../components/Primitives.jsx'

export default function Profile({ profile, decks, trainingStats, onBack }) {
  const mainDeck = decks.find((deck) => deck.id === profile.mainDeckId) || decks[0]

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-black text-paper"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <Card className="border-gold/20 bg-gradient-to-br from-elevated via-surface to-ink" elevated>
        <div className="map-lines" />
        <div className="relative">
          <div className="grid h-20 w-20 place-items-center rounded-[1.5rem] border border-gold/25 bg-gold/10 text-2xl font-black text-gold shadow-gold">
            BL
          </div>
          <h2 className="mt-4 text-3xl font-black text-paper">{profile.displayName}</h2>
          <p className="mt-1 text-sm font-semibold text-cyan">{profile.skillLevel} · {profile.favoriteLeader}</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            Training goal: get cleaner decisions before locals, not a bigger pile of excuses.
          </p>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <StatPill label="Main Deck" value={mainDeck.name} tone="gold" />
        <StatPill label="Hand Reps" value={trainingStats.handsPracticed} tone="success" />
        <StatPill label="Streak" value={`${trainingStats.streak} day`} tone="cyan" />
        <StatPill label="Mode" value="Prototype" tone="muted" />
      </div>

      <Card>
        <h3 className="text-lg font-black text-paper">Goals</h3>
        <div className="mt-3 grid gap-2">
          {profile.goals.map((goal) => (
            <div key={goal} className="rounded-2xl border border-cyan/15 bg-cyan/[0.08] p-3 text-sm font-bold text-paper">
              {goal}
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-black text-paper">Settings</h3>
        <div className="mt-3 grid gap-2">
          <SettingRow icon={Bell} title="Training reminders" body="Coming in Phase 1." />
          <SettingRow icon={SlidersHorizontal} title="Tone level" body="Helpful roast mode is currently on." />
          <SettingRow icon={ShieldCheck} title="Unofficial disclaimer" body="Visible in profile and home." />
        </div>
      </Card>

      <Card className="border-warning/15 bg-warning/[0.08]">
        <h3 className="text-base font-black text-warning">Unofficial fan/training tool</h3>
        <p className="mt-2 text-sm leading-6 text-paper">
          Bounty Lab is an original, unofficial training companion prototype. It does not use official logos,
          copyrighted anime artwork, official card art, or publisher branding. Rules summaries are educational and
          should be verified against the latest official tournament documents before competitive play.
        </p>
      </Card>
    </div>
  )
}

function SettingRow({ icon: Icon, title, body }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-ink/45 p-3">
      <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cyan">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm font-black text-paper">{title}</p>
        <p className="text-xs leading-5 text-muted">{body}</p>
      </div>
    </div>
  )
}
