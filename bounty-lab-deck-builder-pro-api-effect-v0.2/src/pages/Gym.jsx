import { useEffect, useMemo, useState } from 'react'
import { Dices, RotateCcw, Trophy } from 'lucide-react'
import { Card, FieldLabel, ScoreBadge, StatPill } from '../components/Primitives.jsx'
import { drawOpeningHand, rateOpeningHand } from '../utils/analysis.js'

export default function Gym({ decks, selectedDeckId, trainingStats, onPracticeComplete }) {
  const [deckId, setDeckId] = useState(selectedDeckId || decks[0]?.id)
  const [wentFirst, setWentFirst] = useState(true)
  const [opponentLeader, setOpponentLeader] = useState('Unknown local menace')
  const [hand, setHand] = useState([])
  const [result, setResult] = useState(null)
  const [choice, setChoice] = useState(null)

  useEffect(() => {
    if (selectedDeckId) setDeckId(selectedDeckId)
  }, [selectedDeckId])

  const selectedDeck = useMemo(() => decks.find((deck) => deck.id === deckId) || decks[0], [deckId, decks])

  function dealHand() {
    const nextHand = drawOpeningHand(selectedDeck)
    const nextResult = rateOpeningHand(nextHand, selectedDeck, wentFirst)
    setHand(nextHand)
    setResult(nextResult)
    setChoice(null)
  }

  function submitChoice(nextChoice) {
    setChoice(nextChoice)
    if (result) onPracticeComplete(result, nextChoice)
  }

  return (
    <div className="space-y-5">
      <Card elevated>
        <div className="grid gap-4">
          <div>
            <FieldLabel>Select deck</FieldLabel>
            <select
              value={deckId}
              onChange={(event) => setDeckId(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 font-bold text-paper outline-none"
            >
              {decks.map((deck) => (
                <option key={deck.id} value={deck.id} className="bg-ink">
                  {deck.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setWentFirst(true)}
              className={`rounded-2xl border px-4 py-3 text-sm font-black ${
                wentFirst ? 'border-gold/40 bg-gold/15 text-gold' : 'border-white/10 bg-white/5 text-muted'
              }`}
            >
              Going First
            </button>
            <button
              type="button"
              onClick={() => setWentFirst(false)}
              className={`rounded-2xl border px-4 py-3 text-sm font-black ${
                !wentFirst ? 'border-gold/40 bg-gold/15 text-gold' : 'border-white/10 bg-white/5 text-muted'
              }`}
            >
              Going Second
            </button>
          </div>

          <div>
            <FieldLabel>Opponent Leader optional</FieldLabel>
            <input
              value={opponentLeader}
              onChange={(event) => setOpponentLeader(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 font-semibold text-paper outline-none placeholder:text-muted"
              placeholder="Opponent Leader"
            />
          </div>

          <button
            type="button"
            onClick={dealHand}
            className="flex items-center justify-center gap-2 rounded-2xl bg-gold px-5 py-4 text-base font-black text-ink shadow-gold active:scale-[0.99]"
          >
            <Dices className="h-5 w-5" />
            Deal Opening Hand
          </button>
        </div>
      </Card>

      <Card>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan">Hand Gym</p>
            <h2 className="text-lg font-black text-paper">{selectedDeck.name}</h2>
          </div>
          <StatPill label="Reps" value={trainingStats.handsPracticed} tone="success" />
        </div>

        {hand.length ? (
          <div className="grid grid-cols-5 gap-2">
            {hand.map((card) => (
              <HandCard key={card.instanceId} card={card} />
            ))}
          </div>
        ) : (
          <div className="rounded-[1.4rem] border border-dashed border-white/12 bg-white/[0.03] p-5 text-center">
            <Dices className="mx-auto h-8 w-8 text-muted" />
            <p className="mt-3 text-sm font-bold text-paper">Deal a hand and decide whether you keep it.</p>
            <p className="mt-1 text-xs leading-5 text-muted">
              The prototype grades the hand using early plays, searchers, counters, curve, and brick risk.
            </p>
          </div>
        )}

        {hand.length ? (
          <div className="mt-4 grid grid-cols-3 gap-2">
            {['Keep', 'Mulligan', 'Not Sure'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => submitChoice(item)}
                className={`rounded-2xl border px-3 py-3 text-sm font-black ${
                  choice === item
                    ? 'border-cyan/40 bg-cyan/15 text-cyan'
                    : 'border-white/10 bg-white/5 text-paper active:bg-white/10'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        ) : null}
      </Card>

      {result ? (
        <Card className="border-gold/20" elevated>
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-xs font-black text-gold">
                <Trophy className="h-3.5 w-3.5" />
                {result.rating}
              </div>
              <h2 className="mt-3 text-2xl font-black text-paper">{result.summary}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Recommendation: <span className="font-black text-cyan">{result.recommendation}</span>. Opponent:{' '}
                {opponentLeader || 'Unknown'}.
              </p>
            </div>
            <ScoreBadge score={result.score} label="Hand" />
          </div>

          {choice ? (
            <div className="mt-4 rounded-2xl border border-white/10 bg-ink/50 p-4">
              <p className="text-sm font-black text-paper">
                You chose {choice}.{' '}
                {choice === result.recommendation
                  ? 'Clean read.'
                  : 'Questionable read. The app is judging you politely.'}
              </p>
            </div>
          ) : null}

          <div className="mt-4 grid gap-2">
            {result.feedback.map((item) => (
              <FeedbackRow key={item.label} item={item} />
            ))}
          </div>

          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={dealHand}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-black text-paper"
            >
              <RotateCcw className="h-4 w-4" />
              Run it back
            </button>
          </div>
        </Card>
      ) : null}
    </div>
  )
}

function HandCard({ card }) {
  const hasCounter = Number(card.counter) > 0

  return (
    <div className="min-h-36 rounded-[1.05rem] border border-white/10 bg-gradient-to-b from-elevated to-ink p-2 shadow-glow">
      <div className="flex items-center justify-between gap-1">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-gold text-xs font-black text-ink">{card.cost}</span>
        <span className={`text-[0.62rem] font-black ${hasCounter ? 'text-cyan' : 'text-muted'}`}>
          {hasCounter ? `${card.counter / 1000}k` : '—'}
        </span>
      </div>
      <div className="mt-3 h-12 rounded-xl border border-white/10 bg-white/[0.04]">
        <div className="mx-auto mt-3 h-6 w-6 rotate-45 rounded-lg border border-cyan/30 bg-cyan/10" />
      </div>
      <p className="mt-2 line-clamp-3 text-[0.66rem] font-black leading-3 text-paper">{card.name}</p>
      <p className="mt-1 text-[0.58rem] uppercase tracking-wide text-muted">{card.type}</p>
    </div>
  )
}

function FeedbackRow({ item }) {
  const tone = {
    good: 'text-success bg-success/10 border-success/20',
    warn: 'text-warning bg-warning/10 border-warning/20',
    bad: 'text-danger bg-danger/10 border-danger/20',
    info: 'text-cyan bg-cyan/10 border-cyan/20'
  }[item.status]

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-ink/45 p-3">
      <p className="text-sm font-bold text-paper">{item.label}</p>
      <span className={`rounded-full border px-2.5 py-1 text-xs font-black ${tone}`}>{item.value}</span>
    </div>
  )
}
