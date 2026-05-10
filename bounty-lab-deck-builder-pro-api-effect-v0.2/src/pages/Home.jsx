import { BookOpenCheck, Dumbbell, Library, ScrollText, Target, Trophy } from 'lucide-react'
import { Card, HeroCard, StatPill } from '../components/Primitives.jsx'
import { analyzeDeck } from '../utils/analysis.js'

export default function Home({ decks, journalEntries, trainingStats, onNavigate }) {
  const mainDeck = decks[0]
  const analysis = analyzeDeck(mainDeck)
  const losses = journalEntries.filter((entry) => entry.result === 'Loss')
  const mostRecentMistake = losses[0]?.mistakeType || 'No leaks logged'
  const drill =
    mostRecentMistake === 'Over-countered'
      ? 'Play 5 hands and mark every card you refuse to counter with.'
      : analysis.brickRisk > 55
        ? 'Run 5 opening hands and note every hand with 2+ top-end cards.'
        : 'Ask the Judge one timing question before your next match.'

  return (
    <div className="space-y-5">
      <section className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-elevated via-surface to-ink p-5 shadow-glow">
        <div className="map-lines" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan/20 bg-cyan/10 px-3 py-1 text-xs font-black text-cyan">
            <Trophy className="h-3.5 w-3.5" />
            Training companion v0.1
          </div>
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-paper">
            What are we fixing today?
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
            Train smarter. Build cleaner. Stop punting games.
          </p>
        </div>
      </section>

      <div className="grid gap-3">
        <HeroCard
          eyebrow="Rules"
          title="I’m confused about a rule"
          body="Ask the Judge and get a clean answer."
          cta="Ask a Rule"
          icon={BookOpenCheck}
          onClick={() => onNavigate('judge')}
        />
        <HeroCard
          eyebrow="Mulligans"
          title="I keep bricking"
          body="Practice opening hands before locals."
          cta="Start Hand Gym"
          icon={Dumbbell}
          onClick={() => onNavigate('gym')}
        />
        <HeroCard
          eyebrow="Deck Tech"
          title="My deck feels off"
          body="Run Deck Doctor and find the weak spots."
          cta="Analyze Deck"
          icon={Library}
          onClick={() => onNavigate('doctor')}
        />
        <HeroCard
          eyebrow="Review"
          title="I lost and don’t know why"
          body="Log the match and spot patterns."
          cta="Log Match"
          icon={ScrollText}
          onClick={() => onNavigate('journal')}
        />
      </div>

      <Card elevated>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Dashboard</p>
            <h3 className="mt-1 text-lg font-black text-paper">Current training read</h3>
          </div>
          <Target className="h-5 w-5 text-cyan" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <StatPill label="Main Deck" value={mainDeck.name} tone="gold" />
          <StatPill label="Streak" value={`${trainingStats.streak} day`} tone="success" />
          <StatPill label="Last Score" value={`${analysis.overallScore}/100`} tone="cyan" />
          <StatPill label="Leak" value={mostRecentMistake} tone="warning" />
        </div>
        <div className="mt-4 rounded-2xl border border-cyan/15 bg-cyan/[0.08] p-4">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-cyan">Suggested drill</p>
          <p className="mt-1 text-sm leading-5 text-paper">{drill}</p>
        </div>
      </Card>

      <p className="px-1 text-xs leading-5 text-muted">
        Unofficial fan-made training prototype. Not affiliated with or endorsed by any publisher, rights holder, or
        tournament organizer.
      </p>
    </div>
  )
}
