import { Activity, AlertTriangle, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { analyzeDeck } from '../utils/analysis.js'
import { Card, ScoreBadge, StatPill } from '../components/Primitives.jsx'

export default function Doctor({ decks, selectedDeckId, onBack, onSelectDeck }) {
  const deck = decks.find((item) => item.id === selectedDeckId) || decks[0]
  const analysis = analyzeDeck(deck)
  const maxCurveValue = Math.max(...analysis.curve.map((item) => item.value), 1)

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-black text-paper"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to decks
      </button>

      <Card className="border-gold/20 bg-gradient-to-br from-elevated via-surface to-ink" elevated>
        <div className="map-lines" />
        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Deck Doctor Report</p>
              <h2 className="mt-2 text-3xl font-black leading-tight text-paper">{deck.name}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{analysis.doctorTone}</p>
            </div>
            <ScoreBadge score={analysis.overallScore} label="Overall" />
          </div>

          <div className="mt-4">
            <select
              value={deck.id}
              onChange={(event) => onSelectDeck(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 font-bold text-paper outline-none"
            >
              {decks.map((item) => (
                <option key={item.id} value={item.id} className="bg-ink">
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan">Curve Health</p>
            <h3 className="text-lg font-black text-paper">Cost spread</h3>
          </div>
          <Activity className="h-5 w-5 text-cyan" />
        </div>

        <div className="space-y-3">
          {analysis.curve.map((item) => (
            <div key={item.label}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="font-bold text-paper">{item.label} cost</span>
                <span className="font-black text-muted">{item.value}</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan to-gold"
                  style={{ width: `${Math.max(8, (item.value / maxCurveValue) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <StatPill label="Curve" value={`${analysis.curveScore}/100`} tone="cyan" />
        <StatPill label="Counters" value={`${analysis.counterScore}/100`} tone="success" />
        <StatPill label="Early Game" value={`${analysis.earlyGameScore}/100`} tone="gold" />
        <StatPill label="Defense" value={`${analysis.defenseScore}/100`} tone="cyan" />
        <StatPill label="Consistency" value={`${analysis.consistencyScore}/100`} tone="success" />
        <StatPill label="Brick Risk" value={`${analysis.brickRisk}%`} tone={analysis.brickRisk > 55 ? 'danger' : 'warning'} />
      </div>

      <Card>
        <h3 className="text-lg font-black text-paper">Counter package</h3>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <StatPill label="Counter" value={analysis.breakdown.counterCount} />
          <StatPill label="2k" value={analysis.breakdown.twoKCounterCount} tone="success" />
          <StatPill label="No Counter" value={analysis.breakdown.noCounterCount} tone="warning" />
        </div>
      </Card>

      <Card className="border-danger/15">
        <div className="mb-3 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-warning" />
          <h3 className="text-lg font-black text-paper">Top problems</h3>
        </div>
        <div className="grid gap-2">
          {analysis.topProblems.map((problem) => (
            <div key={problem} className="rounded-2xl border border-white/10 bg-ink/45 p-3 text-sm leading-5 text-paper">
              {problem}
            </div>
          ))}
        </div>
      </Card>

      <Card className="border-success/15">
        <div className="mb-3 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-success" />
          <h3 className="text-lg font-black text-paper">Suggested fixes</h3>
        </div>
        <div className="grid gap-2">
          {analysis.suggestions.map((suggestion) => (
            <div key={suggestion} className="rounded-2xl border border-success/15 bg-success/[0.08] p-3 text-sm leading-5 text-paper">
              {suggestion}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
