import {
  analyzeDeckPro,
  drawOpeningHand,
  expandDeckCards,
  rateOpeningHand,
  shuffleCards
} from './deckBuilderPro.js'

export { drawOpeningHand, expandDeckCards, rateOpeningHand, shuffleCards }

export function analyzeDeck(deck) {
  const analysis = analyzeDeckPro(deck)
  const earlyCount = analysis.curve.earlyCount
  const midCount = analysis.curve.midCount
  const lateCount = analysis.curve.lateCount

  return {
    totalCards: analysis.legality.totalCards,
    curveScore: getBreakdownPercent(analysis.breakdown, 'Curve'),
    counterScore: getBreakdownPercent(analysis.breakdown, 'Counter package'),
    earlyGameScore: getBreakdownPercent(analysis.breakdown, 'Early game'),
    defenseScore: Math.round((getBreakdownPercent(analysis.breakdown, 'Counter package') + getBreakdownPercent(analysis.breakdown, 'Early game')) / 2),
    consistencyScore: getBreakdownPercent(analysis.breakdown, 'Consistency'),
    brickRisk: analysis.brickRisk.score,
    overallScore: analysis.score,
    summary: analysis.summary,
    doctorTone: analysis.summary,
    topProblems: analysis.topProblems,
    suggestions: analysis.suggestedFixes,
    breakdown: {
      earlyCount,
      midCount,
      lateCount,
      counterCount: analysis.counters.counterCount,
      twoKCounterCount: analysis.counters.twoKCounterCount,
      searcherCount: analysis.counts.searcherCount,
      eventStageCount: countEventStages(analysis.deck),
      bossCount: analysis.counts.finisherCount,
      noCounterCount: analysis.counters.noCounterCount
    },
    curve: [
      { label: '1–3', value: earlyCount },
      { label: '4–5', value: midCount },
      { label: '6+', value: lateCount }
    ]
  }
}

function getBreakdownPercent(breakdown, label) {
  const item = breakdown.find((entry) => entry.label === label)
  if (!item) return 0
  return Math.round((item.value / item.max) * 100)
}

function countEventStages(deck) {
  return deck.cards.reduce((sum, card) => {
    const type = card.type || ''
    return sum + (['Event', 'Stage'].includes(type) ? Number(card.quantity || 0) : 0)
  }, 0)
}
