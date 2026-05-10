import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  Copy,
  Dices,
  Edit3,
  FileText,
  FlaskConical,
  Plus,
  Save,
  Search,
  ShieldAlert,
  Sparkles,
  Trash2,
  Wand2,
  X
} from 'lucide-react'
import { Card, EmptyState, FieldLabel, ScoreBadge, StatPill } from '../Primitives.jsx'
import {
  CARD_COLORS,
  CARD_TYPES,
  DEFAULT_CARD,
  DEFAULT_LEADER,
  EFFECT_COSTS,
  EFFECT_RISKS,
  EFFECT_TAGS,
  EFFECT_TARGETS,
  EFFECT_TIMINGS,
  ROLE_TAGS,
  analyzeDeckPro,
  checkDeckLegality,
  createEmptyDeck,
  createId,
  drawOpeningHand,
  duplicateDeck,
  fetchOptcgCard,
  getCardIssues,
  getDeckStatus,
  getMainDeckCount,
  normalizeCard,
  normalizeDeck,
  normalizeLeader,
  parseEffectText,
  rateOpeningHand,
  stampDeck,
  validateCardNumber
} from '../../utils/deckBuilderPro.js'

const filterChips = ['All', 'Cost', 'Type', 'Counter', 'Role', 'Issues']

const toneClasses = {
  cyan: 'border-cyan/20 bg-cyan/10 text-cyan',
  gold: 'border-gold/25 bg-gold/10 text-gold',
  success: 'border-success/25 bg-success/10 text-success',
  warning: 'border-warning/25 bg-warning/10 text-warning',
  danger: 'border-danger/25 bg-danger/10 text-danger',
  muted: 'border-white/10 bg-white/5 text-muted'
}

export function StatusPill({ children, tone = 'cyan', className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[0.68rem] font-black uppercase tracking-[0.14em] ${toneClasses[tone]} ${className}`}>
      {children}
    </span>
  )
}

export function StatCard({ label, value, detail, tone = 'cyan' }) {
  return (
    <div className={`rounded-2xl border p-3 ${toneClasses[tone]}`}>
      <p className="text-[0.66rem] font-black uppercase tracking-[0.16em] opacity-80">{label}</p>
      <p className="mt-1 text-xl font-black text-paper">{value}</p>
      {detail ? <p className="mt-1 text-xs leading-4 text-muted">{detail}</p> : null}
    </div>
  )
}

export function LegalityBadge({ status }) {
  const tone = status === 'Legal' ? 'success' : status === 'Needs Fixes' ? 'warning' : 'danger'
  return <StatusPill tone={tone}>{status}</StatusPill>
}

export function BrickRiskBadge({ risk }) {
  return <StatusPill tone={risk.tone}>{risk.label} Brick Risk</StatusPill>
}

export function DeckHealthScore({ analysis, compact = false }) {
  return (
    <Card className={compact ? 'p-3' : ''}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Deck Health</p>
          <h3 className="mt-1 text-xl font-black text-paper">{analysis.label}</h3>
          <p className="mt-1 text-sm leading-5 text-muted">{analysis.topReason}</p>
        </div>
        <ScoreBadge score={analysis.score} label="Health" />
      </div>
      {!compact ? (
        <div className="mt-4 grid gap-2">
          {analysis.breakdown.map((item) => (
            <div key={item.label}>
              <div className="mb-1 flex items-center justify-between text-xs font-bold">
                <span className="text-muted">{item.label}</span>
                <span className="text-paper">
                  {item.value}/{item.max}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-ink/70">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan to-gold"
                  style={{ width: `${Math.min(100, Math.round((item.value / item.max) * 100))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </Card>
  )
}

export function CurveChart({ curve }) {
  const maxValue = Math.max(...curve.buckets.map((bucket) => bucket.value), 1)

  return (
    <Card>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan">Curve Analysis</p>
          <h3 className="mt-1 text-lg font-black text-paper">{curve.feedback}</h3>
        </div>
        <StatusPill tone={curve.feedback === 'Curve looks clean.' ? 'success' : 'warning'}>{curve.earlyCount} early</StatusPill>
      </div>
      <div className="grid grid-cols-8 items-end gap-2">
        {curve.buckets.map((bucket) => (
          <div key={bucket.key} className="text-center">
            <div className="flex h-24 items-end rounded-xl bg-ink/70 p-1">
              <div
                className="w-full rounded-lg bg-gradient-to-t from-cyan/70 to-gold/80"
                style={{ height: `${Math.max(8, (bucket.value / maxValue) * 100)}%` }}
              />
            </div>
            <p className="mt-2 text-xs font-black text-paper">{bucket.label}</p>
            <p className="text-[0.66rem] font-bold text-muted">{bucket.value}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}

export function CounterBreakdown({ counters }) {
  return (
    <Card>
      <div className="mb-4">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan">Counter Package</p>
        <h3 className="mt-1 text-lg font-black text-paper">{counters.warnings[0]}</h3>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <StatPill label="Counter Cards" value={counters.counterCount} tone="success" />
        <StatPill label="1k Counters" value={counters.oneKCounterCount} tone="cyan" />
        <StatPill label="2k Counters" value={counters.twoKCounterCount} tone="gold" />
        <StatPill label="No Counter" value={counters.noCounterCount} tone={counters.noCounterCount > 24 ? 'danger' : 'warning'} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {counters.warnings.map((warning) => (
          <StatusPill key={warning} tone={warning.includes('solid') ? 'success' : 'warning'}>
            {warning}
          </StatusPill>
        ))}
      </div>
    </Card>
  )
}

export function RoleBreakdown({ roles }) {
  return (
    <Card>
      <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan">Role Breakdown</p>
      <h3 className="mt-1 text-lg font-black text-paper">Every card needs a job.</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {roles.map((item) => (
          <span
            key={item.role}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-muted"
          >
            <span className="text-paper">{item.count}</span> {item.role}
          </span>
        ))}
      </div>
    </Card>
  )
}


export function EffectAnalysisPanel({ effects }) {
  const scoreRows = [
    ['Hand advantage', effects.handAdvantageScore],
    ['Removal', effects.removalScore],
    ['Board pressure', effects.boardPressureScore],
    ['Tempo', effects.tempoScore],
    ['Sequencing difficulty', effects.sequencingDifficulty]
  ]

  return (
    <Card>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan">Effect Intelligence</p>
          <h3 className="mt-1 text-lg font-black text-paper">{effects.identity}</h3>
          <p className="mt-1 text-sm leading-5 text-muted">
            Reads effect text and manual tags to spot themes, resource strain, and setup risk.
          </p>
        </div>
        <StatusPill tone={effects.conditionalRisk >= 10 ? 'warning' : 'success'}>
          {effects.conditionalRisk} conditional
        </StatusPill>
      </div>

      <div className="grid gap-2">
        {scoreRows.map(([label, value]) => (
          <div key={label}>
            <div className="mb-1 flex items-center justify-between text-xs font-bold">
              <span className="text-muted">{label}</span>
              <span className="text-paper">{value}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-ink/70">
              <div className="h-full rounded-full bg-gradient-to-r from-cyan to-gold" style={{ width: `${Math.min(100, value)}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {effects.primaryThemes.length ? (
          effects.primaryThemes.map((theme) => (
            <span key={theme.tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-muted">
              <span className="text-paper">{theme.count}</span> {theme.tag}
            </span>
          ))
        ) : (
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-muted">
            No effect themes yet
          </span>
        )}
      </div>

      <div className="mt-4 space-y-2">
        {effects.warnings.map((warning) => (
          <p key={warning} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm leading-5 text-paper">
            {warning}
          </p>
        ))}
      </div>
    </Card>
  )
}

export function CoachPanel({ coach }) {
  return (
    <Card className="border-gold/20 bg-gradient-to-br from-gold/10 via-surface to-elevated">
      <div className="map-lines" />
      <div className="relative">
        <div className="mb-4 flex items-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-2xl border border-gold/25 bg-gold/10 text-gold">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Live Coach</p>
            <h3 className="text-lg font-black text-paper">This deck is being watched.</h3>
          </div>
        </div>
        <CoachSection title="What’s working" items={coach.working} tone="success" />
        <CoachSection title="What’s risky" items={coach.risky} tone="warning" />
        <CoachSection title="Fix first" items={coach.fixFirst} tone="gold" />
        <CoachSection title="Suggested adds" items={coach.suggestedAdds} tone="cyan" />
        <CoachSection title="Suggested cuts" items={coach.suggestedCuts} tone="danger" />
      </div>
    </Card>
  )
}

function CoachSection({ title, items, tone }) {
  return (
    <div className="mt-3 rounded-2xl border border-white/10 bg-ink/45 p-3">
      <p className={`text-[0.68rem] font-black uppercase tracking-[0.16em] ${tone === 'gold' ? 'text-gold' : tone === 'danger' ? 'text-danger' : tone === 'warning' ? 'text-warning' : tone === 'success' ? 'text-success' : 'text-cyan'}`}>
        {title}
      </p>
      <ul className="mt-2 space-y-1.5">
        {items.map((item) => (
          <li key={item} className="text-sm leading-5 text-paper">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function DeckCard({ deck, onEdit, onAnalyze, onTest, onDuplicate, onDelete }) {
  const normalized = normalizeDeck(deck)
  const analysis = analyzeDeckPro(normalized)
  const status = getDeckStatus(normalized)
  const count = getMainDeckCount(normalized)

  return (
    <Card className="card-sheen border-white/10 bg-gradient-to-br from-elevated via-surface to-ink">
      <div className="map-lines" />
      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              <LegalityBadge status={status} />
              <BrickRiskBadge risk={analysis.brickRisk} />
            </div>
            <h3 className="text-xl font-black tracking-tight text-paper">{normalized.name}</h3>
            <p className="mt-1 text-sm leading-5 text-muted">{normalized.leaderInfo.name || 'No Leader set'}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {normalized.leaderInfo.colors.map((color) => (
                <StatusPill key={color} tone="muted">
                  {color}
                </StatusPill>
              ))}
            </div>
          </div>
          <ScoreBadge score={analysis.score} label="Health" />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <StatCard label="Main" value={`${count}/50`} detail="Leader excluded" tone={count === 50 ? 'success' : 'warning'} />
          <StatCard label="Edited" value={normalized.lastEdited || 'Today'} detail="local draft" tone="cyan" />
          <StatCard label="Risk" value={analysis.brickRisk.label} detail={analysis.curve.feedback} tone={analysis.brickRisk.tone} />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <ActionButton icon={Edit3} label="Edit" onClick={onEdit} />
          <ActionButton icon={BarChart3} label="Analyze" onClick={onAnalyze} />
          <ActionButton icon={Dices} label="Test Hands" onClick={onTest} />
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <ActionButton icon={Copy} label="Duplicate" onClick={onDuplicate} muted />
          <ActionButton icon={Trash2} label="Delete" onClick={onDelete} danger />
        </div>
      </div>
    </Card>
  )
}

function ActionButton({ icon: Icon, label, onClick, danger = false, muted = false }) {
  const classes = danger
    ? 'border-danger/20 bg-danger/10 text-danger'
    : muted
      ? 'border-white/10 bg-white/5 text-muted'
      : 'border-cyan/20 bg-cyan/10 text-cyan'

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-xs font-black uppercase tracking-[0.12em] active:scale-[0.99] ${classes}`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  )
}

export function DecksDashboard({ decks, onCreateDeck, onEditDeck, onAnalyzeDeck, onTestDeck, onDuplicateDeck, onDeleteDeck }) {
  const normalizedDecks = decks.map(normalizeDeck)

  return (
    <div className="space-y-5">
      <Card elevated className="bg-gradient-to-br from-elevated via-surface to-ink">
        <div className="map-lines" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Deck Builder Pro</p>
            <h2 className="mt-1 text-2xl font-black leading-tight text-paper">Build cleaner. Brick less.</h2>
            <p className="mt-2 text-sm leading-5 text-muted">
              Legal checks, live coaching, curve reads, counters, hand tests, and Deck Doctor reports.
            </p>
          </div>
          <button
            type="button"
            onClick={onCreateDeck}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-gold/25 bg-gold/10 text-gold"
            aria-label="Create new deck"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </Card>

      {normalizedDecks.length ? (
        <div className="space-y-4">
          {normalizedDecks.map((deck) => (
            <DeckCard
              key={deck.id}
              deck={deck}
              onEdit={() => onEditDeck(deck.id)}
              onAnalyze={() => onAnalyzeDeck(deck.id)}
              onTest={() => onTestDeck(deck.id)}
              onDuplicate={() => onDuplicateDeck(deck.id)}
              onDelete={() => onDeleteDeck(deck.id)}
            />
          ))}
        </div>
      ) : (
        <EmptyState title="No decks yet" body="Create a lab deck and let the coach start judging your ratios." />
      )}
    </div>
  )
}

export function DeckEditor({ deck, onBack, onChangeDeck, onAnalyze, onTestHands }) {
  const normalized = normalizeDeck(deck)
  const analysis = analyzeDeckPro(normalized)
  const legality = checkDeckLegality(normalized)
  const [filter, setFilter] = useState('All')
  const [cardModal, setCardModal] = useState({ open: false, card: null })
  const [leaderOpen, setLeaderOpen] = useState(false)

  const visibleCards = useMemo(() => {
    const cards = normalized.cards.map((card) => ({
      ...card,
      issues: getCardIssues(card, normalized, legality)
    }))

    if (filter === 'Cost') return [...cards].sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name))
    if (filter === 'Type') return [...cards].sort((a, b) => a.type.localeCompare(b.type) || a.name.localeCompare(b.name))
    if (filter === 'Counter') return cards.filter((card) => Number(card.counter) > 0)
    if (filter === 'Role') return cards.filter((card) => card.roleTags.length)
    if (filter === 'Issues') return cards.filter((card) => card.issues.length)
    return cards
  }, [filter, normalized, legality])

  function updateDeck(patch) {
    onChangeDeck(stampDeck({ ...normalized, ...patch }))
  }

  function upsertCard(card) {
    const normalizedCard = normalizeCard(card)
    const exists = normalized.cards.some((item) => item.id === normalizedCard.id)
    const cards = exists
      ? normalized.cards.map((item) => (item.id === normalizedCard.id ? normalizedCard : item))
      : [{ ...normalizedCard, id: normalizedCard.id || createId('card') }, ...normalized.cards]

    updateDeck({ cards })
    setCardModal({ open: false, card: null })
  }

  function deleteCard(cardId) {
    updateDeck({ cards: normalized.cards.filter((card) => card.id !== cardId) })
  }

  function changeQuantity(cardId, quantity) {
    if (quantity <= 0) {
      deleteCard(cardId)
      return
    }

    updateDeck({
      cards: normalized.cards.map((card) => (card.id === cardId ? { ...card, quantity } : card))
    })
  }

  function saveLeader(leader) {
    const nextLeader = normalizeLeader(leader)
    updateDeck({
      leader: nextLeader.name,
      colors: nextLeader.colors,
      leaderInfo: nextLeader
    })
    setLeaderOpen(false)
  }

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-black text-paper"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Decks
      </button>

      <Card elevated className="border-gold/20 bg-gradient-to-br from-elevated via-surface to-ink">
        <div className="map-lines" />
        <div className="relative space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <FieldLabel>Deck name</FieldLabel>
              <input
                value={normalized.name}
                onChange={(event) => updateDeck({ name: event.target.value })}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 text-xl font-black text-paper outline-none placeholder:text-muted"
                placeholder="Deck name"
              />
            </div>
            <ScoreBadge score={analysis.score} label="Health" />
          </div>

          <div className="rounded-2xl border border-white/10 bg-ink/45 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan">Leader</p>
                <h3 className="mt-1 text-lg font-black text-paper">{normalized.leaderInfo.name || 'No Leader set'}</h3>
                <p className="mt-1 text-xs text-muted">
                  {normalized.leaderInfo.cardNumber || 'No number'} · {normalized.leaderInfo.life} Life · {normalized.leaderInfo.power} Power
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {normalized.leaderInfo.colors.map((color) => (
                    <StatusPill key={color} tone="muted">
                      {color}
                    </StatusPill>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLeaderOpen(true)}
                className="rounded-2xl border border-gold/25 bg-gold/10 px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-gold"
              >
                Edit Leader
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <StatCard label="Status" value={<LegalityBadge status={legality.isLegal ? 'Legal' : 'Illegal'} />} detail={`${legality.totalCards}/50 main deck`} tone={legality.isLegal ? 'success' : 'danger'} />
            <StatCard label="Brick Risk" value={analysis.brickRisk.label} detail={analysis.curve.feedback} tone={analysis.brickRisk.tone} />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <ActionButton icon={Plus} label="Add Card" onClick={() => setCardModal({ open: true, card: null })} />
            <ActionButton icon={BarChart3} label="Analyze Deck" onClick={onAnalyze} />
            <ActionButton icon={Dices} label="Test Opening Hand" onClick={onTestHands} />
            <ActionButton icon={Save} label="Save Deck" onClick={() => onChangeDeck(stampDeck(normalized))} muted />
          </div>
        </div>
      </Card>

      <DeckHealthScore analysis={analysis} />
      <CoachPanel coach={analysis.coach} />

      <Card>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan">Main Deck</p>
            <h3 className="mt-1 text-lg font-black text-paper">{legality.totalCards}/50 cards</h3>
          </div>
          <LegalityBadge status={legality.isLegal ? 'Legal' : 'Illegal'} />
        </div>

        <div className="no-scrollbar -mx-1 mb-4 flex gap-2 overflow-x-auto px-1">
          {filterChips.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`shrink-0 rounded-full border px-3 py-2 text-sm font-bold ${
                filter === item ? 'border-gold/40 bg-gold/15 text-gold' : 'border-white/10 bg-white/5 text-muted'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {visibleCards.length ? (
          <div className="space-y-3">
            {visibleCards.map((card) => (
              <CardRow
                key={card.id}
                card={card}
                issues={card.issues}
                onEdit={() => setCardModal({ open: true, card })}
                onDelete={() => deleteCard(card.id)}
                onQuantityChange={(quantity) => changeQuantity(card.id, quantity)}
              />
            ))}
          </div>
        ) : (
          <EmptyState title="No cards match" body="The filter found nothing. Either that is good news or your deck is hiding." />
        )}
      </Card>

      <CurveChart curve={analysis.curve} />
      <CounterBreakdown counters={analysis.counters} />
      <RoleBreakdown roles={analysis.roles} />
      <EffectAnalysisPanel effects={analysis.effects} />

      {cardModal.open ? (
        <AddCardModal
          card={cardModal.card}
          deck={normalized}
          onClose={() => setCardModal({ open: false, card: null })}
          onSave={upsertCard}
        />
      ) : null}

      {leaderOpen ? (
        <LeaderEditor
          leader={normalized.leaderInfo}
          onClose={() => setLeaderOpen(false)}
          onSave={saveLeader}
        />
      ) : null}
    </div>
  )
}

export function CardRow({ card, issues, onEdit, onDelete, onQuantityChange }) {
  const safeIssues = issues || []

  return (
    <article className="rounded-[1.35rem] border border-white/10 bg-ink/45 p-3">
      <div className="flex items-start gap-3">
        <div className="grid h-14 w-12 shrink-0 place-items-center rounded-2xl border border-cyan/20 bg-cyan/10 text-lg font-black text-cyan">
          x{card.quantity}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h4 className="truncate text-base font-black text-paper">{card.name || 'Unnamed Card'}</h4>
              <p className="mt-0.5 text-xs font-bold text-muted">
                {card.cardNumber || 'No #'} · {card.color} · {card.type}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => onQuantityChange(Number(card.quantity) - 1)}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/5 text-paper"
                aria-label="Decrease quantity"
              >
                -
              </button>
              <button
                type="button"
                onClick={() => onQuantityChange(Number(card.quantity) + 1)}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/5 text-paper"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <StatusPill tone="muted">Cost {card.cost}</StatusPill>
            {card.type === 'Character' ? <StatusPill tone="muted">{card.power} Power</StatusPill> : null}
            <StatusPill tone={Number(card.counter) >= 2000 ? 'gold' : Number(card.counter) > 0 ? 'cyan' : 'warning'}>
              {card.counter} Counter
            </StatusPill>
          </div>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {card.roleTags.slice(0, 6).map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[0.68rem] font-bold text-muted">
                {tag}
              </span>
            ))}
            {card.effectTags.slice(0, 4).map((tag) => (
              <span key={tag} className="rounded-full border border-cyan/20 bg-cyan/10 px-2 py-1 text-[0.68rem] font-bold text-cyan">
                {tag}
              </span>
            ))}
          </div>

          {card.effectSummary ? (
            <p className="mt-2 line-clamp-2 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs leading-4 text-muted">
              {card.effectSummary}
            </p>
          ) : null}

          {safeIssues.length ? (
            <div className="mt-2 space-y-1">
              {safeIssues.map((issue) => (
                <div key={issue} className="rounded-xl border border-danger/20 bg-danger/10 px-3 py-2 text-xs font-bold leading-4 text-danger">
                  {issue}
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onEdit}
              className="rounded-2xl border border-cyan/20 bg-cyan/10 px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-cyan"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="rounded-2xl border border-danger/20 bg-danger/10 px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-danger"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export function AddCardModal({ card, deck, onClose, onSave }) {
  const [draft, setDraft] = useState(() => normalizeCard(card || DEFAULT_CARD))
  const [lookupNumber, setLookupNumber] = useState(draft.cardNumber || '')
  const [lookupState, setLookupState] = useState({ status: 'idle', message: '', fromCache: false, foundCard: null })
  const editing = Boolean(card)
  const normalizedDeck = normalizeDeck(deck || {})
  const sameNumberCards = normalizedDeck.cards.filter((item) => item.cardNumber === draft.cardNumber && item.id !== draft.id)
  const duplicateWarning = draft.cardNumber && sameNumberCards.length ? 'Duplicate card already in deck. Saving will update a separate row unless you edit the existing one.' : ''
  const existingCopies = sameNumberCards.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
  const copyWarning = draft.cardNumber && existingCopies + Number(draft.quantity || 0) > 4
    ? `${draft.cardNumber} would have ${existingCopies + Number(draft.quantity || 0)} copies. Max is 4.`
    : ''

  function update(field, value) {
    setDraft((current) => {
      const next = { ...current, [field]: value }

      if (field === 'effectText' || field === 'effectSummary') {
        const parsed = parseEffectText(`${field === 'effectText' ? value : next.effectText} ${field === 'effectSummary' ? value : next.effectSummary}`)
        return {
          ...next,
          effectTags: next.effectTags.length ? next.effectTags : parsed.effectTags,
          effectTiming: next.effectTiming.length ? next.effectTiming : parsed.effectTiming,
          effectCost: next.effectCost.length ? next.effectCost : parsed.effectCost,
          effectTarget: parsed.effectTarget || next.effectTarget,
          effectRisk: parsed.effectRisk || next.effectRisk,
          requiresCondition: parsed.requiresCondition || next.requiresCondition,
          conditionNotes: next.conditionNotes || parsed.conditionNotes
        }
      }

      return next
    })
  }

  function toggleRole(role) {
    setDraft((current) => ({
      ...current,
      roleTags: current.roleTags.includes(role)
        ? current.roleTags.filter((item) => item !== role)
        : [...current.roleTags, role]
    }))
  }

  async function lookupCard() {
    const requestedNumber = lookupNumber.trim().toUpperCase()

    if (!validateCardNumber(requestedNumber)) {
      setLookupState({
        status: 'error',
        message: 'Invalid card number. Try OP01-001, ST01-001, or another set-number format.',
        fromCache: false,
        foundCard: null
      })
      return
    }

    setLookupState({ status: 'loading', message: 'Checking local cache, then OPTCG API...', fromCache: false, foundCard: null })

    try {
      const { card: fetchedCard, fromCache } = await fetchOptcgCard(requestedNumber)
      const mergedCard = normalizeCard({
        ...draft,
        ...fetchedCard,
        id: draft.id || createId('card'),
        quantity: draft.quantity || 1,
        roleTags: draft.roleTags.length ? draft.roleTags : fetchedCard.roleTags
      })

      setDraft(mergedCard)
      setLookupNumber(mergedCard.cardNumber)
      setLookupState({
        status: 'success',
        message: fromCache ? 'Loaded from local card cache.' : 'Fetched from OPTCG API and cached locally.',
        fromCache,
        foundCard: mergedCard
      })
    } catch (error) {
      const message = error.code === 'CARD_NOT_FOUND'
        ? 'Card not found. You can still enter it manually.'
        : error.code === 'INVALID_CARD_NUMBER'
          ? error.message
          : 'API unavailable. Manual entry is still open.'
      setLookupState({ status: 'error', message, fromCache: false, foundCard: null })
    }
  }

  function submit(event) {
    event.preventDefault()
    onSave(normalizeCard({
      ...draft,
      id: draft.id || createId('card'),
      quantity: Number(draft.quantity || 1),
      cost: Number(draft.cost || 0),
      power: Number(draft.power || 0),
      counter: Number(draft.counter || 0)
    }))
  }

  return (
    <ModalShell title={editing ? 'Edit Card' : 'Add Card'} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <CardLookup
          lookupNumber={lookupNumber}
          onLookupNumberChange={setLookupNumber}
          onLookup={lookupCard}
          lookupState={lookupState}
        />

        <div className="grid grid-cols-2 gap-3">
          <FormInput label="Card name" value={draft.name} onChange={(value) => update('name', value)} required />
          <FormInput label="Card number" value={draft.cardNumber} onChange={(value) => update('cardNumber', value.toUpperCase())} required />
          <FormInput label="Quantity" type="number" min="1" value={draft.quantity} onChange={(value) => update('quantity', value)} required />
          <FormSelect label="Color" value={draft.color} onChange={(value) => update('color', value)} options={CARD_COLORS} />
          <FormSelect label="Type" value={draft.type} onChange={(value) => update('type', value)} options={CARD_TYPES} />
          <FormInput label="Cost" type="number" min="0" value={draft.cost} onChange={(value) => update('cost', value)} required />
          <FormInput label="Power" type="number" min="0" value={draft.power} onChange={(value) => update('power', value)} />
          <FormSelect label="Counter" value={String(draft.counter)} onChange={(value) => update('counter', Number(value))} options={['0', '1000', '2000']} />
          <FormInput label="Set" value={draft.set} onChange={(value) => update('set', value)} />
          <FormInput label="Rarity" value={draft.rarity} onChange={(value) => update('rarity', value)} />
        </div>

        {duplicateWarning ? <WarningBox message={duplicateWarning} /> : null}
        {copyWarning ? <WarningBox message={copyWarning} danger /> : null}
        {draft.type === 'Leader' ? <WarningBox message="Leader cards do not belong in the main deck. Save this under Edit Leader instead." danger /> : null}

        <TagPicker
          label="Role tags"
          options={ROLE_TAGS}
          values={draft.roleTags}
          onToggle={toggleRole}
          activeClass="border-gold/40 bg-gold/15 text-gold"
        />

        <div>
          <FieldLabel>Effect text</FieldLabel>
          <textarea
            value={draft.effectText}
            onChange={(event) => update('effectText', event.target.value)}
            rows="4"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 text-sm font-semibold text-paper outline-none placeholder:text-muted"
            placeholder="Paste or fetch effect text. Bounty Lab will infer effect tags."
          />
        </div>

        <div>
          <FieldLabel>Effect summary</FieldLabel>
          <textarea
            value={draft.effectSummary}
            onChange={(event) => update('effectSummary', event.target.value)}
            rows="3"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 text-sm font-semibold text-paper outline-none placeholder:text-muted"
            placeholder="Short readable effect summary."
          />
        </div>

        <EffectTagEditor
          draft={draft}
          onChange={(patch) => setDraft((current) => normalizeCard({ ...current, ...patch }))}
        />

        <div>
          <FieldLabel>Condition Notes</FieldLabel>
          <textarea
            value={draft.conditionNotes}
            onChange={(event) => update('conditionNotes', event.target.value)}
            rows="3"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 text-sm font-semibold text-paper outline-none placeholder:text-muted"
            placeholder="Setup requirements, Leader restrictions, opponent conditions..."
          />
        </div>

        <div>
          <FieldLabel>Notes</FieldLabel>
          <textarea
            value={draft.notes}
            onChange={(event) => update('notes', event.target.value)}
            rows="3"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 text-sm font-semibold text-paper outline-none placeholder:text-muted"
            placeholder="Why is this card here?"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-black text-muted"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-2xl bg-gold px-4 py-3 text-sm font-black text-ink shadow-gold"
          >
            Save Card
          </button>
        </div>
      </form>
    </ModalShell>
  )
}

export function CardLookup({ lookupNumber, onLookupNumberChange, onLookup, lookupState }) {
  return (
    <div className="rounded-[1.35rem] border border-cyan/20 bg-cyan/10 p-3">
      <div className="mb-3 flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-2xl border border-cyan/20 bg-ink/50 text-cyan">
          <Search className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan">Card Lookup</p>
          <p className="text-xs leading-4 text-muted">Fetch by card number from OPTCG API, then edit anything manually.</p>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_auto] gap-2">
        <input
          value={lookupNumber}
          onChange={(event) => onLookupNumberChange(event.target.value.toUpperCase())}
          className="rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 text-sm font-black uppercase tracking-[0.08em] text-paper outline-none placeholder:text-muted"
          placeholder="OP01-001"
        />
        <button
          type="button"
          onClick={onLookup}
          disabled={lookupState.status === 'loading'}
          className="inline-flex items-center gap-2 rounded-2xl bg-gold px-4 py-3 text-sm font-black text-ink disabled:opacity-60"
        >
          <Wand2 className="h-4 w-4" />
          {lookupState.status === 'loading' ? 'Fetching' : 'Fetch'}
        </button>
      </div>

      {lookupState.message ? (
        <p className={`mt-3 rounded-2xl border px-3 py-2 text-xs font-bold leading-4 ${
          lookupState.status === 'success'
            ? 'border-success/20 bg-success/10 text-success'
            : lookupState.status === 'error'
              ? 'border-warning/20 bg-warning/10 text-warning'
              : 'border-white/10 bg-white/5 text-muted'
        }`}>
          {lookupState.message}
        </p>
      ) : null}

      {lookupState.foundCard ? (
        <div className="mt-3 rounded-2xl border border-white/10 bg-ink/55 p-3">
          <p className="text-sm font-black text-paper">{lookupState.foundCard.name}</p>
          <p className="mt-1 text-xs font-bold text-muted">
            {lookupState.foundCard.cardNumber} · {lookupState.foundCard.color} · {lookupState.foundCard.type} · {lookupState.foundCard.set || 'Unknown set'} · {lookupState.foundCard.rarity || 'No rarity'}
          </p>
        </div>
      ) : null}
    </div>
  )
}

export function EffectTagEditor({ draft, onChange }) {
  function toggleArray(field, value) {
    const current = Array.isArray(draft[field]) ? draft[field] : []
    onChange({
      [field]: current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
    })
  }

  return (
    <div className="space-y-4 rounded-[1.35rem] border border-white/10 bg-ink/35 p-3">
      <div className="flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-2xl border border-gold/20 bg-gold/10 text-gold">
          <Sparkles className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Effect Intelligence</p>
          <p className="text-xs leading-4 text-muted">Auto-parsed tags stay editable. The coach trusts tags more than vibes.</p>
        </div>
      </div>

      <TagPicker
        label="Effect Timing"
        options={EFFECT_TIMINGS}
        values={draft.effectTiming}
        onToggle={(value) => toggleArray('effectTiming', value)}
        activeClass="border-cyan/40 bg-cyan/15 text-cyan"
      />

      <TagPicker
        label="Effect Tags"
        options={EFFECT_TAGS}
        values={draft.effectTags}
        onToggle={(value) => toggleArray('effectTags', value)}
        activeClass="border-gold/40 bg-gold/15 text-gold"
      />

      <TagPicker
        label="Effect Cost"
        options={EFFECT_COSTS}
        values={draft.effectCost}
        onToggle={(value) => toggleArray('effectCost', value)}
        activeClass="border-warning/40 bg-warning/15 text-warning"
      />

      <div className="grid grid-cols-2 gap-3">
        <FormSelect label="Effect Target" value={draft.effectTarget} onChange={(value) => onChange({ effectTarget: value })} options={EFFECT_TARGETS} />
        <FormSelect label="Effect Risk" value={draft.effectRisk} onChange={(value) => onChange({ effectRisk: value })} options={EFFECT_RISKS} />
      </div>

      <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm font-bold text-paper">
        <input
          type="checkbox"
          checked={draft.requiresCondition}
          onChange={(event) => onChange({ requiresCondition: event.target.checked })}
          className="h-4 w-4 accent-[#F5C542]"
        />
        Requires setup/condition
      </label>
    </div>
  )
}

function TagPicker({ label, options, values, onToggle, activeClass }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="mt-2 flex max-h-44 flex-wrap gap-2 overflow-y-auto rounded-2xl border border-white/10 bg-ink/50 p-3">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onToggle(option)}
            className={`rounded-full border px-3 py-2 text-xs font-bold ${
              values.includes(option)
                ? activeClass
                : 'border-white/10 bg-white/5 text-muted'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}

function WarningBox({ message, danger = false }) {
  return (
    <p className={`rounded-2xl border px-3 py-2 text-xs font-bold leading-4 ${
      danger ? 'border-danger/20 bg-danger/10 text-danger' : 'border-warning/20 bg-warning/10 text-warning'
    }`}>
      {message}
    </p>
  )
}

export function LeaderEditor({ leader, onClose, onSave }) {
  const [draft, setDraft] = useState(() => normalizeLeader(leader || DEFAULT_LEADER))

  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function toggleColor(color) {
    setDraft((current) => {
      const colors = current.colors.includes(color)
        ? current.colors.filter((item) => item !== color)
        : [...current.colors, color]

      return { ...current, colors: colors.length ? colors : [color] }
    })
  }

  function submit(event) {
    event.preventDefault()
    onSave({
      ...draft,
      life: Number(draft.life || 5),
      power: Number(draft.power || 5000)
    })
  }

  return (
    <ModalShell title="Edit Leader" onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <FormInput label="Leader name" value={draft.name} onChange={(value) => update('name', value)} required />
        <FormInput label="Leader card number" value={draft.cardNumber} onChange={(value) => update('cardNumber', value)} required />

        <div>
          <FieldLabel>Leader colors</FieldLabel>
          <div className="mt-2 flex flex-wrap gap-2">
            {CARD_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => toggleColor(color)}
                className={`rounded-full border px-3 py-2 text-sm font-bold ${
                  draft.colors.includes(color)
                    ? 'border-gold/40 bg-gold/15 text-gold'
                    : 'border-white/10 bg-white/5 text-muted'
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <FormInput label="Leader life" type="number" min="1" value={draft.life} onChange={(value) => update('life', value)} />
          <FormInput label="Leader power" type="number" min="0" value={draft.power} onChange={(value) => update('power', value)} />
        </div>

        <div>
          <FieldLabel>Leader notes</FieldLabel>
          <textarea
            value={draft.notes}
            onChange={(event) => update('notes', event.target.value)}
            rows="3"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 text-sm font-semibold text-paper outline-none placeholder:text-muted"
            placeholder="Game plan, DON!! math, local meta notes..."
          />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-black text-muted"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-2xl bg-gold px-4 py-3 text-sm font-black text-ink shadow-gold"
          >
            Save Leader
          </button>
        </div>
      </form>
    </ModalShell>
  )
}

function ModalShell({ title, children, onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/70 px-3 pb-3 backdrop-blur-xl">
      <div className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-[2rem] border border-white/10 bg-surface p-4 shadow-glow">
        <div className="sticky top-0 z-10 -mx-4 -mt-4 mb-4 flex items-center justify-between gap-3 border-b border-white/10 bg-surface/95 px-4 py-4 backdrop-blur-xl">
          <h3 className="text-lg font-black text-paper">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 text-muted"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

function FormInput({ label, value, onChange, type = 'text', required = false, min }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <input
        type={type}
        min={min}
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 text-sm font-semibold text-paper outline-none placeholder:text-muted"
      />
    </div>
  )
}

function FormSelect({ label, value, onChange, options }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 text-sm font-semibold text-paper outline-none"
      >
        {options.map((option) => (
          <option key={option} value={option} className="bg-ink">
            {option}
          </option>
        ))}
      </select>
    </div>
  )
}

export function DeckDoctorReport({ deck, onBack, onEdit, onTestHands }) {
  const normalized = normalizeDeck(deck)
  const analysis = analyzeDeckPro(normalized)
  const legality = analysis.legality

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-black text-paper"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Decks
      </button>

      <Card elevated className="border-gold/20 bg-gradient-to-br from-elevated via-surface to-ink">
        <div className="map-lines" />
        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Deck Doctor Report</p>
              <h2 className="mt-1 text-2xl font-black text-paper">{normalized.name}</h2>
              <p className="mt-2 text-sm leading-5 text-muted">{analysis.summary}</p>
            </div>
            <ScoreBadge score={analysis.score} label="Score" />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <LegalityBadge status={legality.isLegal ? 'Legal' : 'Illegal'} />
            <BrickRiskBadge risk={analysis.brickRisk} />
            <StatusPill tone="cyan">{analysis.label}</StatusPill>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <ActionButton icon={Edit3} label="Edit Deck" onClick={onEdit} />
            <ActionButton icon={Dices} label="Test Hands" onClick={onTestHands} />
          </div>
        </div>
      </Card>

      <DeckHealthScore analysis={analysis} />

      <ReportSection
        icon={legality.isLegal ? CheckCircle2 : AlertTriangle}
        title="Deck Status"
        tone={legality.isLegal ? 'success' : 'danger'}
        items={legality.isLegal ? ['Deck is legal. The judge is not glaring yet.'] : legality.issues.map((issue) => issue.message)}
      />

      <CurveChart curve={analysis.curve} />
      <CounterBreakdown counters={analysis.counters} />

      <div className="grid gap-3">
        <StatPill label="Early Game" value={`${analysis.curve.earlyCount} cards`} tone={analysis.curve.earlyCount >= 14 ? 'success' : 'warning'} />
        <StatPill label="Mid Game" value={`${analysis.curve.midCount} cards`} tone="cyan" />
        <StatPill label="Late Game" value={`${analysis.curve.lateCount} cards`} tone={analysis.curve.lateCount > 10 ? 'danger' : 'gold'} />
        <StatPill label="Consistency" value={`${analysis.counts.searcherCount} searchers`} tone={analysis.counts.searcherCount >= 4 ? 'success' : 'warning'} />
        <StatPill label="Win Condition" value={`${analysis.counts.finisherCount} closers`} tone={analysis.counts.finisherCount >= 4 ? 'success' : 'warning'} />
      </div>

      <RoleBreakdown roles={analysis.roles} />
      <EffectAnalysisPanel effects={analysis.effects} />

      <ReportSection icon={ShieldAlert} title="Top 3 Problems" tone="warning" items={analysis.topProblems} />
      <ReportSection icon={FlaskConical} title="Suggested Fixes" tone="cyan" items={analysis.suggestedFixes} />
      <ReportSection icon={FileText} title="Coach Summary" tone="gold" items={[analysis.summary]} />
    </div>
  )
}

function ReportSection({ icon: Icon, title, items, tone }) {
  return (
    <Card>
      <div className="mb-3 flex items-center gap-2">
        <div className={`grid h-10 w-10 place-items-center rounded-2xl border ${toneClasses[tone]}`}>
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-black text-paper">{title}</h3>
      </div>
      <div className="space-y-2">
        {items.map((item) => (
          <p key={item} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm leading-5 text-paper">
            {item}
          </p>
        ))}
      </div>
    </Card>
  )
}

export function OpeningHandTester({ deck, onBack, onEdit }) {
  const normalized = normalizeDeck(deck)
  const [wentFirst, setWentFirst] = useState(true)
  const [hand, setHand] = useState([])
  const [result, setResult] = useState(null)
  const [choice, setChoice] = useState(null)

  function dealHand() {
    const nextHand = drawOpeningHand(normalized)
    setHand(nextHand)
    setResult(rateOpeningHand(nextHand, normalized, wentFirst))
    setChoice(null)
  }

  function choose(nextChoice) {
    setChoice(nextChoice)
  }

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-black text-paper"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Decks
      </button>

      <Card elevated className="border-cyan/20 bg-gradient-to-br from-elevated via-surface to-ink">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan">Opening Hand Tester</p>
            <h2 className="mt-1 text-2xl font-black text-paper">{normalized.name}</h2>
            <p className="mt-2 text-sm leading-5 text-muted">
              Randomly deals 5 cards from quantities in this deck. The coach grades the keep, not your optimism.
            </p>
          </div>
          <button
            type="button"
            onClick={onEdit}
            className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-muted"
          >
            Edit
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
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

        <button
          type="button"
          onClick={dealHand}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gold px-5 py-4 text-base font-black text-ink shadow-gold active:scale-[0.99]"
        >
          <Dices className="h-5 w-5" />
          Deal 5 Cards
        </button>
      </Card>

      <Card>
        {hand.length ? (
          <div className="grid grid-cols-5 gap-2">
            {hand.map((card) => (
              <div key={card.instanceId} className="min-h-32 rounded-2xl border border-cyan/20 bg-gradient-to-br from-cyan/10 to-white/[0.03] p-2">
                <p className="text-[0.62rem] font-black uppercase tracking-[0.12em] text-cyan">Cost {card.cost}</p>
                <p className="mt-2 line-clamp-3 text-xs font-black leading-4 text-paper">{card.name}</p>
                <p className="mt-2 text-[0.62rem] font-bold text-muted">{card.type}</p>
                <p className="mt-1 text-[0.62rem] font-bold text-gold">{card.counter} Counter</p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title="No hand dealt" body="Tap Deal 5 Cards. The deck cannot disappoint you until you ask it to." />
        )}

        {result ? (
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-ink/55 p-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Coach Grade</p>
                <h3 className="mt-1 text-xl font-black text-paper">{result.rating}</h3>
                <p className="mt-1 text-sm leading-5 text-muted">{result.summary}</p>
              </div>
              <ScoreBadge score={result.score} label="Hand" />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {['Keep', 'Mulligan', 'Not Sure'].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => choose(option)}
                  className={`rounded-2xl border px-3 py-3 text-xs font-black uppercase tracking-[0.12em] ${
                    choice === option ? 'border-gold/40 bg-gold/15 text-gold' : 'border-white/10 bg-white/5 text-muted'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            {choice ? (
              <p className="rounded-2xl border border-cyan/20 bg-cyan/10 p-3 text-sm font-bold leading-5 text-paper">
                You chose {choice}. Coach says {result.recommendation}.{' '}
                {choice === result.recommendation ? 'Clean read.' : 'The hand and your confidence are not friends yet.'}
              </p>
            ) : null}

            <div className="grid gap-2">
              {result.feedback.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                  <span className="text-sm font-bold text-muted">{item.label}</span>
                  <span className={`text-sm font-black ${item.status === 'good' ? 'text-success' : item.status === 'bad' ? 'text-danger' : 'text-warning'}`}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Card>
    </div>
  )
}

export function makeNewDeck() {
  return stampDeck(createEmptyDeck())
}

export function copyDeck(deck) {
  return duplicateDeck(deck)
}
