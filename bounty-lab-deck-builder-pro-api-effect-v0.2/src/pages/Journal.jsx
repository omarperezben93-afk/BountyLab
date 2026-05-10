import { useMemo, useState } from 'react'
import { Plus, TrendingDown } from 'lucide-react'
import { Card, FieldLabel, StatPill } from '../components/Primitives.jsx'

const mistakeTypes = [
  'Bad mulligan',
  'Over-countered',
  'Under-countered',
  'Attacked wrong target',
  'Played too slow',
  'Overcommitted board',
  'Ignored board',
  'Used removal too early',
  'Used removal too late',
  'Forgot Leader effect',
  'Misused DON!!',
  'Poor sequencing',
  'Bad matchup knowledge',
  'Bad deck build',
  'Tilt/misplay'
]

export default function Journal({ decks, entries, onAddEntry }) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    deckId: decks[0]?.id,
    opponentLeader: '',
    result: 'Loss',
    wentFirst: true,
    turnLostControl: 4,
    mistakeType: 'Over-countered',
    cardsOverperformed: '',
    cardsUnderperformed: '',
    notes: ''
  })

  const insights = useMemo(() => buildInsights(entries), [entries])

  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function submitEntry(event) {
    event.preventDefault()
    onAddEntry({
      ...form,
      id: `j-${Date.now()}`,
      createdAt: 'Just now',
      turnLostControl: Number(form.turnLostControl)
    })
    setShowForm(false)
    setForm((current) => ({ ...current, opponentLeader: '', notes: '' }))
  }

  return (
    <div className="space-y-5">
      <Card elevated>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Battle Journal</p>
            <h2 className="mt-1 text-2xl font-black text-paper">Stop repeating the same punt.</h2>
            <p className="mt-1 text-sm leading-5 text-muted">Log matches, spot patterns, fix the habit.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowForm((value) => !value)}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold text-ink shadow-gold"
            aria-label="Log match"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </Card>

      {showForm ? (
        <Card>
          <form className="grid gap-4" onSubmit={submitEntry}>
            <div>
              <FieldLabel>My deck</FieldLabel>
              <select
                value={form.deckId}
                onChange={(event) => updateForm('deckId', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 font-bold text-paper outline-none"
              >
                {decks.map((deck) => (
                  <option key={deck.id} value={deck.id} className="bg-ink">
                    {deck.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <FieldLabel>Opponent Leader</FieldLabel>
              <input
                value={form.opponentLeader}
                onChange={(event) => updateForm('opponentLeader', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 font-semibold text-paper outline-none"
                placeholder="Red Aggro Leader"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {['Win', 'Loss'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => updateForm('result', item)}
                  className={`rounded-2xl border px-4 py-3 text-sm font-black ${
                    form.result === item
                      ? item === 'Win'
                        ? 'border-success/30 bg-success/10 text-success'
                        : 'border-danger/30 bg-danger/10 text-danger'
                      : 'border-white/10 bg-white/5 text-muted'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => updateForm('wentFirst', true)}
                className={`rounded-2xl border px-4 py-3 text-sm font-black ${
                  form.wentFirst ? 'border-gold/40 bg-gold/15 text-gold' : 'border-white/10 bg-white/5 text-muted'
                }`}
              >
                Went First
              </button>
              <button
                type="button"
                onClick={() => updateForm('wentFirst', false)}
                className={`rounded-2xl border px-4 py-3 text-sm font-black ${
                  !form.wentFirst ? 'border-gold/40 bg-gold/15 text-gold' : 'border-white/10 bg-white/5 text-muted'
                }`}
              >
                Went Second
              </button>
            </div>

            <div>
              <FieldLabel>Turn game went bad</FieldLabel>
              <input
                type="number"
                min="0"
                max="20"
                value={form.turnLostControl}
                onChange={(event) => updateForm('turnLostControl', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 font-semibold text-paper outline-none"
              />
            </div>

            <div>
              <FieldLabel>Main mistake</FieldLabel>
              <select
                value={form.mistakeType}
                onChange={(event) => updateForm('mistakeType', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 font-bold text-paper outline-none"
              >
                {mistakeTypes.map((mistake) => (
                  <option key={mistake} value={mistake} className="bg-ink">
                    {mistake}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <FieldLabel>Cards that felt good</FieldLabel>
              <input
                value={form.cardsOverperformed}
                onChange={(event) => updateForm('cardsOverperformed', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 font-semibold text-paper outline-none"
              />
            </div>

            <div>
              <FieldLabel>Cards that felt bad</FieldLabel>
              <input
                value={form.cardsUnderperformed}
                onChange={(event) => updateForm('cardsUnderperformed', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 font-semibold text-paper outline-none"
              />
            </div>

            <div>
              <FieldLabel>Notes</FieldLabel>
              <textarea
                value={form.notes}
                onChange={(event) => updateForm('notes', event.target.value)}
                className="mt-2 min-h-28 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 font-semibold text-paper outline-none"
                placeholder="What actually happened?"
              />
            </div>

            <button type="submit" className="rounded-2xl bg-gold px-5 py-4 text-base font-black text-ink shadow-gold">
              Save Match
            </button>
          </form>
        </Card>
      ) : null}

      <Card>
        <div className="mb-4 flex items-center gap-2">
          <TrendingDown className="h-5 w-5 text-warning" />
          <h3 className="text-lg font-black text-paper">Pattern insights</h3>
        </div>
        <div className="grid gap-2">
          {insights.map((insight) => (
            <div key={insight} className="rounded-2xl border border-warning/15 bg-warning/[0.08] p-3 text-sm leading-5 text-paper">
              {insight}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-3">
        {entries.map((entry) => {
          const deck = decks.find((item) => item.id === entry.deckId)
          return (
            <Card key={entry.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className={`rounded-full border px-2.5 py-1 text-xs font-black ${
                      entry.result === 'Win'
                        ? 'border-success/25 bg-success/10 text-success'
                        : 'border-danger/25 bg-danger/10 text-danger'
                    }`}
                  >
                    {entry.result}
                  </span>
                  <h3 className="mt-3 text-lg font-black text-paper">vs {entry.opponentLeader}</h3>
                  <p className="mt-1 text-sm text-muted">{deck?.name || 'Unknown deck'} · {entry.createdAt}</p>
                </div>
                <StatPill label="Mistake" value={entry.mistakeType} tone={entry.result === 'Win' ? 'success' : 'warning'} />
              </div>
              <p className="mt-3 text-sm leading-6 text-paper">{entry.notes}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-2xl border border-success/15 bg-success/[0.08] p-3">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-success">Good</p>
                  <p className="mt-1 text-sm text-paper">{entry.cardsOverperformed || 'Not logged'}</p>
                </div>
                <div className="rounded-2xl border border-danger/15 bg-danger/[0.08] p-3">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-danger">Bad</p>
                  <p className="mt-1 text-sm text-paper">{entry.cardsUnderperformed || 'Not logged'}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

function buildInsights(entries) {
  const losses = entries.filter((entry) => entry.result === 'Loss')
  const secondLosses = losses.filter((entry) => !entry.wentFirst).length
  const mistakeCounts = entries.reduce((counts, entry) => {
    counts[entry.mistakeType] = (counts[entry.mistakeType] || 0) + 1
    return counts
  }, {})
  const topMistake = Object.entries(mistakeCounts).sort((a, b) => b[1] - a[1])[0]
  const turnFourLosses = losses.filter((entry) => Number(entry.turnLostControl) === 4).length
  const insights = []

  if (entries.length === 0) return ['Log one match. The app cannot roast what it cannot see.']

  if (secondLosses >= 1) insights.push('You lose often when going second. Check opening hands that need tempo but do not build board.')
  if (topMistake?.[0]) insights.push(`Your most common mistake is ${topMistake[0]}. The journal is starting to see a pattern.`)
  if (turnFourLosses >= 1) insights.push('You are losing around turn 4 often, which usually points to weak midgame planning.')
  if (losses.some((entry) => entry.cardsUnderperformed)) {
    insights.push('You keep marking cards as dead. Your Deck Doctor should check curve and role balance.')
  }

  return insights.slice(0, 4)
}
