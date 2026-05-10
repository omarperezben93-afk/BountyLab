export const CARD_COLORS = ['Red', 'Green', 'Blue', 'Purple', 'Black', 'Yellow']

export const MAIN_DECK_TYPES = ['Character', 'Event', 'Stage']
export const CARD_TYPES = ['Character', 'Event', 'Stage', 'Leader', 'DON!!']

export const CARD_CACHE_KEY = 'bountyLab_cardCache'
export const OPTCG_CARD_ENDPOINT = 'https://optcgapi.com/api/sets/card'

export const ROLE_TAGS = [
  'Searcher',
  'Blocker',
  'Removal',
  'Rush',
  '2k Counter',
  '1k Counter',
  'No Counter',
  'Early Play',
  'Midgame',
  'Boss Card',
  'Finisher',
  'Brick',
  'Event',
  'Stage',
  'Draw',
  'Ramp',
  'Rest Effect',
  'KO Effect',
  'Life Manipulation',
  'Defensive Tool',
  'Combo Piece',
  'Board Pressure',
  'Leader Synergy',
  'Tech Card',
  'Meta Call',
  'High Risk',
  'Win Condition'
]

export const EFFECT_TIMINGS = [
  'On Play',
  'When Attacking',
  'Activate Main',
  'Once Per Turn',
  'On KO',
  'Blocker',
  'Counter',
  'Trigger',
  'End of Turn',
  'Opponent Turn',
  'DON Attached',
  'Static/Passive'
]

export const EFFECT_TAGS = [
  'Search',
  'Draw',
  'Discard',
  'Ramp',
  'Rest',
  'KO',
  'Bounce',
  'Bottom Deck',
  'Trash',
  'Power Boost',
  'Cost Reduction',
  'Cost Increase',
  'Life Add',
  'Life Take',
  'Life Look',
  'Rearrange',
  'Blocker',
  'Rush',
  'Banish',
  'Double Attack',
  'Pressure',
  'Removal',
  'Board Control',
  'Protection',
  'Recovery',
  'Hand Advantage',
  'Deck Filtering',
  'Trigger Value',
  'Counter Event',
  'Leader Synergy',
  'Combo Piece',
  'Conditional',
  'High Risk',
  'Resource Negative',
  'Tempo Positive',
  'Defensive Tool',
  'Board Pressure',
  'Cost-based Target',
  'Power-based Target'
]

export const EFFECT_COSTS = [
  'None',
  'Rest this card',
  'Trash this card',
  'Discard card',
  'Return DON',
  'Attach DON',
  'Pay DON',
  'Lose life',
  'Requires specific Leader',
  'Requires specific color',
  'Requires specific type',
  'Requires opponent condition',
  'Requires card in trash',
  'Requires card in hand',
  'Requires board setup'
]

export const EFFECT_TARGETS = [
  'Self',
  'My Leader',
  'Opponent Leader',
  'My Character',
  'Opponent Character',
  'Any Character',
  'Rested Character',
  'Cost-based Character',
  'Power-based Character',
  'Life',
  'Hand',
  'Deck',
  'Trash',
  'DON',
  'Board'
]

export const EFFECT_RISKS = ['Low', 'Medium', 'High']

export const DEFAULT_LEADER = {
  name: '',
  cardNumber: '',
  colors: ['Red'],
  life: 5,
  power: 5000,
  notes: ''
}

export const DEFAULT_CARD = {
  name: '',
  cardNumber: '',
  quantity: 4,
  color: 'Red',
  type: 'Character',
  cost: 1,
  power: 3000,
  counter: 1000,
  roleTags: ['Early Play'],
  notes: '',
  effectText: '',
  effectSummary: '',
  effectTags: [],
  effectTiming: [],
  effectCost: ['None'],
  effectTarget: 'Self',
  effectRisk: 'Low',
  effectSynergyTags: [],
  requiresCondition: false,
  conditionNotes: '',
  set: '',
  rarity: '',
  source: '',
  fetchedAt: ''
}

export function createEmptyDeck() {
  const now = new Date().toISOString()

  return {
    id: createId('deck'),
    name: 'Untitled Lab Deck',
    leader: '',
    colors: ['Red'],
    format: 'Local testing',
    notes: '',
    createdAt: now,
    updatedAt: now,
    lastEdited: 'Just now',
    cards: [],
    leaderInfo: { ...DEFAULT_LEADER }
  }
}

export function createId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`
}

export function normalizeDeck(deck = {}) {
  const leaderInfo = normalizeLeader(deck.leaderInfo || {
    name: deck.leader || '',
    cardNumber: deck.leaderCardNumber || '',
    colors: deck.colors || ['Red'],
    life: deck.leaderLife || 5,
    power: deck.leaderPower || 5000,
    notes: deck.leaderNotes || ''
  })

  return {
    ...deck,
    id: deck.id || createId('deck'),
    name: deck.name || 'Untitled Lab Deck',
    leader: leaderInfo.name,
    colors: leaderInfo.colors,
    format: deck.format || 'Local testing',
    notes: deck.notes || '',
    createdAt: deck.createdAt || new Date().toISOString(),
    updatedAt: deck.updatedAt || deck.lastEditedAt || new Date().toISOString(),
    lastEdited: deck.lastEdited || formatRelativeDate(deck.updatedAt || deck.lastEditedAt),
    leaderInfo,
    cards: Array.isArray(deck.cards) ? deck.cards.map(normalizeCard) : []
  }
}

export function normalizeLeader(leader = {}) {
  const colors = normalizeColors(leader.colors || leader.color || ['Red'])

  return {
    name: leader.name || '',
    cardNumber: normalizeCardNumber(leader.cardNumber || leader.card_number || leader.cardSetId || ''),
    colors: colors.length ? colors : ['Red'],
    life: Number(leader.life || 5),
    power: Number(leader.power || 5000),
    notes: leader.notes || ''
  }
}

export function normalizeCard(card = {}) {
  const roleTags = uniqueArray(Array.isArray(card.roleTags) ? card.roleTags : Array.isArray(card.tags) ? card.tags : [])
  const type = normalizeCardType(card.type || card.card_type || card.cardType)
  const color = normalizeColors(card.color || card.colors || card.card_color || 'Red')[0] || 'Red'
  const effectText = card.effectText || card.card_text || card.effect_summary || ''
  const effectSummary = card.effectSummary || summarizeEffect(effectText)
  const parsed = parseEffectText(`${effectText} ${effectSummary}`)

  const effectTags = uniqueArray([
    ...toArray(card.effectTags),
    ...(card.effectTags && card.effectTags.length ? [] : parsed.effectTags),
    ...inferEffectTagsFromRoles(roleTags)
  ])
  const effectTiming = uniqueArray([
    ...toArray(card.effectTiming),
    ...(card.effectTiming && card.effectTiming.length ? [] : parsed.effectTiming)
  ])
  const effectCost = uniqueArray([
    ...toArray(card.effectCost),
    ...(card.effectCost && card.effectCost.length ? [] : parsed.effectCost)
  ])
  const effectSynergyTags = uniqueArray([
    ...toArray(card.effectSynergyTags),
    ...inferEffectSynergyTags(effectTags, roleTags)
  ])

  return {
    id: card.id || createId('card'),
    name: stripVariantName(card.name || card.customCardName || card.card_name || ''),
    cardNumber: normalizeCardNumber(card.cardNumber || card.card_number || card.card_set_id || card.setCode || ''),
    quantity: clampNumber(card.quantity ?? 1, 1, 99),
    color,
    type,
    cost: clampNumber(card.cost ?? card.card_cost ?? 0, 0, 99),
    power: type === 'Character' || type === 'Leader' ? clampNumber(card.power ?? card.card_power ?? 0, 0, 99999) : Number(card.power || card.card_power || 0),
    counter: normalizeCounter(card.counter ?? card.counter_amount),
    roleTags,
    notes: card.notes || '',
    issueBadges: Array.isArray(card.issueBadges) ? card.issueBadges : [],
    effectText,
    effectSummary,
    effectTags,
    effectTiming,
    effectCost: effectCost.length ? effectCost : ['None'],
    effectTarget: EFFECT_TARGETS.includes(card.effectTarget) ? card.effectTarget : parsed.effectTarget,
    effectRisk: EFFECT_RISKS.includes(card.effectRisk) ? card.effectRisk : parsed.effectRisk,
    effectSynergyTags,
    requiresCondition: Boolean(card.requiresCondition || parsed.requiresCondition),
    conditionNotes: card.conditionNotes || parsed.conditionNotes || '',
    set: card.set || card.set_name || card.setName || '',
    rarity: card.rarity || '',
    source: card.source || '',
    fetchedAt: card.fetchedAt || ''
  }
}

export function stampDeck(deck) {
  const updatedAt = new Date().toISOString()
  const normalized = normalizeDeck(deck)

  return {
    ...normalized,
    updatedAt,
    lastEdited: 'Just now'
  }
}

export function getMainDeckCount(deck) {
  return normalizeDeck(deck).cards.reduce((sum, card) => sum + Number(card.quantity || 0), 0)
}

export function getLeaderColors(deck) {
  return normalizeDeck(deck).leaderInfo.colors
}

export function getDeckStatus(deck) {
  const legality = checkDeckLegality(deck)
  if (legality.isLegal) return 'Legal'
  if (legality.totalCards === 50 && legality.errors.length <= 2) return 'Needs Fixes'
  return 'Illegal'
}

export function checkDeckLegality(deck) {
  const normalized = normalizeDeck(deck)
  const issues = []
  const leader = normalized.leaderInfo || DEFAULT_LEADER
  const leaderColors = leader.colors || []
  const totalCards = getMainDeckCount(normalized)

  if (!leader.name && !leader.cardNumber) {
    issues.push(makeIssue('missing-leader', 'Missing Leader. Add exactly 1 Leader before testing this deck.'))
  }

  if (totalCards < 50) {
    issues.push(makeIssue('under-50', `Deck has ${totalCards}/50 cards. Add ${50 - totalCards} card${50 - totalCards === 1 ? '' : 's'}.`))
  }

  if (totalCards > 50) {
    issues.push(makeIssue('over-50', `Deck has ${totalCards}/50 cards. Cut ${totalCards - 50} card${totalCards - 50 === 1 ? '' : 's'}.`))
  }

  const cardNumberCounts = {}

  normalized.cards.forEach((card) => {
    const normalizedCard = normalizeCard(card)
    const quantity = Number(normalizedCard.quantity || 0)
    const missingFields = []

    if (!normalizedCard.name) missingFields.push('name')
    if (!normalizedCard.cardNumber) missingFields.push('card number')
    if (!normalizedCard.color) missingFields.push('color')
    if (!normalizedCard.type) missingFields.push('type')
    if (normalizedCard.cost === null || normalizedCard.cost === undefined || Number.isNaN(Number(normalizedCard.cost))) missingFields.push('cost')

    if (missingFields.length) {
      issues.push(makeIssue(
        'missing-card-fields',
        `${normalizedCard.name || normalizedCard.cardNumber || 'A card'} is missing required fields: ${missingFields.join(', ')}.`,
        normalizedCard
      ))
    }

    if (!MAIN_DECK_TYPES.includes(normalizedCard.type)) {
      issues.push(makeIssue(
        'invalid-main-deck-type',
        `${normalizedCard.type} cards do not belong in the 50-card main deck.`,
        normalizedCard
      ))
    }

    const cardColors = normalizeColors(normalizedCard.color)
    const colorMatches = cardColors.some((color) => leaderColors.includes(color))
    if (leaderColors.length && cardColors.length && !colorMatches) {
      issues.push(makeIssue(
        'wrong-color',
        `This ${cardColors.join('/')} card does not match your ${leaderColors.join('/')} Leader.`,
        normalizedCard
      ))
    }

    const looksLikeLeader =
      normalizedCard.type === 'Leader' ||
      (leader.cardNumber && normalizeCardNumber(normalizedCard.cardNumber) === normalizeCardNumber(leader.cardNumber)) ||
      (leader.name && normalizedCard.name && normalizedCard.name.toLowerCase() === leader.name.toLowerCase()) ||
      /-L$/i.test(normalizedCard.cardNumber)

    if (looksLikeLeader) {
      issues.push(makeIssue('leader-in-main', 'Leader cards do not belong in the main deck.', normalizedCard))
    }

    if (normalizedCard.cardNumber) {
      const key = normalizeCardNumber(normalizedCard.cardNumber)
      cardNumberCounts[key] = (cardNumberCounts[key] || 0) + quantity
    }
  })

  Object.entries(cardNumberCounts).forEach(([cardNumber, quantity]) => {
    if (quantity > 4) {
      issues.push(makeIssue('too-many-copies', `${cardNumber} has ${quantity} copies. Max is 4.`, { cardNumber }))
    }
  })

  const errors = issues.filter((issue) => issue.severity === 'error')
  const warnings = issues.filter((issue) => issue.severity !== 'error')

  return {
    isLegal: errors.length === 0 && issues.length === 0,
    totalCards,
    issues,
    errors,
    warnings
  }
}

function makeIssue(type, message, card = {}, severity = 'error') {
  return {
    type,
    message,
    cardId: card.id,
    cardNumber: card.cardNumber,
    severity
  }
}

export function analyzeCostCurve(deck) {
  const normalized = normalizeDeck(deck)
  const bucketKeys = ['0', '1', '2', '3', '4', '5', '6', '7+']
  const buckets = bucketKeys.map((key) => ({ key, label: key, value: 0 }))

  normalized.cards.forEach((card) => {
    const quantity = Number(card.quantity || 0)
    const cost = Number(card.cost || 0)
    const key = cost >= 7 ? '7+' : String(cost)
    const bucket = buckets.find((item) => item.key === key)
    if (bucket) bucket.value += quantity
  })

  const earlyCount = countCards(normalized, (card) => Number(card.cost) >= 1 && Number(card.cost) <= 3)
  const midCount = countCards(normalized, (card) => Number(card.cost) >= 4 && Number(card.cost) <= 5)
  const lateCount = countCards(normalized, (card) => Number(card.cost) >= 6)
  const highCostCount = lateCount

  let feedback = 'Curve looks clean.'
  if (highCostCount >= 11) feedback = 'Too many high-cost cards.'
  else if (earlyCount < 10) feedback = 'Not enough early plays.'
  else if (highCostCount >= 8 && earlyCount < 14) feedback = 'This deck may brick before it starts playing the game.'

  return {
    buckets,
    earlyCount,
    midCount,
    lateCount,
    highCostCount,
    feedback
  }
}

export function analyzeCounterPackage(deck) {
  const normalized = normalizeDeck(deck)
  const counterCount = countCards(normalized, (card) => Number(card.counter) > 0 || card.roleTags.includes('1k Counter') || card.roleTags.includes('2k Counter'))
  const oneKCounterCount = countCards(normalized, (card) => Number(card.counter) === 1000 || card.roleTags.includes('1k Counter'))
  const twoKCounterCount = countCards(normalized, (card) => Number(card.counter) === 2000 || card.roleTags.includes('2k Counter'))
  const noCounterCount = countCards(normalized, (card) => Number(card.counter) === 0 || card.roleTags.includes('No Counter'))
  const defensiveEventCount = countCards(
    normalized,
    (card) => card.type === 'Event' && (card.roleTags.includes('Defensive Tool') || card.effectTags.includes('Counter Event') || card.effectTags.includes('Protection'))
  )

  const warnings = []
  if (counterCount < 24) warnings.push('Not enough counters.')
  if (twoKCounterCount < 8) warnings.push('Not enough 2k counters.')
  if (noCounterCount > 24) warnings.push('Too many no-counter cards.')
  if (!warnings.length) warnings.push('Counter package looks solid.')

  return {
    counterCount,
    oneKCounterCount,
    twoKCounterCount,
    noCounterCount,
    defensiveEventCount,
    warnings
  }
}

export function analyzeRoles(deck) {
  const normalized = normalizeDeck(deck)
  const roles = [
    'Searcher',
    'Blocker',
    'Removal',
    'Early Play',
    'Boss Card',
    'Finisher',
    'Defensive Tool',
    'Win Condition',
    'Brick',
    'High Risk'
  ]

  return roles.map((role) => ({
    role,
    count: countCards(normalized, (card) => card.roleTags.includes(role))
  }))
}

export function analyzeEffectPackage(deck) {
  const normalized = normalizeDeck(deck)
  const tagCounts = {}
  const timingCounts = {}
  const costCounts = {}

  normalized.cards.forEach((card) => {
    const quantity = Number(card.quantity || 0)

    card.effectTags.forEach((tag) => {
      tagCounts[tag] = (tagCounts[tag] || 0) + quantity
    })

    card.effectTiming.forEach((timing) => {
      timingCounts[timing] = (timingCounts[timing] || 0) + quantity
    })

    card.effectCost.forEach((cost) => {
      costCounts[cost] = (costCounts[cost] || 0) + quantity
    })
  })

  const handAdvantageScore = clampNumber((tagCounts.Draw || 0) * 1.8 + (tagCounts.Search || 0) * 1.6 + (tagCounts['Deck Filtering'] || 0), 0, 100)
  const removalScore = clampNumber((tagCounts.KO || 0) * 2 + (tagCounts.Removal || 0) * 1.2 + (tagCounts.Bounce || 0) * 1.4 + (tagCounts['Board Control'] || 0), 0, 100)
  const boardPressureScore = clampNumber((tagCounts.Pressure || 0) * 1.8 + (tagCounts.Rush || 0) * 1.5 + (tagCounts['Double Attack'] || 0) * 2.2 + (tagCounts['Board Pressure'] || 0), 0, 100)
  const tempoScore = clampNumber((tagCounts['Tempo Positive'] || 0) * 1.6 + (tagCounts.Ramp || 0) * 1.2 + (tagCounts.Rest || 0) - (tagCounts['Resource Negative'] || 0) * 0.7, 0, 100)
  const conditionalRisk = countCards(normalized, (card) => card.requiresCondition || card.effectTags.includes('Conditional') || card.effectRisk === 'High')
  const resourceStrain = countCards(normalized, (card) => card.effectCost.some((cost) => ['Discard card', 'Return DON', 'Lose life', 'Pay DON'].includes(cost)) || card.effectTags.includes('Resource Negative'))
  const attackTimingCount = timingCounts['When Attacking'] || 0
  const sequencingDifficulty = clampNumber(conditionalRisk * 3 + resourceStrain * 2 + attackTimingCount * 1.4, 0, 100)

  const warnings = []
  if (conditionalRisk >= 10) warnings.push('Your deck has a lot of conditional effects. If the setup is not online, these cards may feel dead.')
  if (resourceStrain >= 8 && handAdvantageScore < 28) warnings.push('You have discard costs, but not enough draw to replace the cards you lose.')
  if ((tagCounts.Ramp || 0) >= 6 && countCards(normalized, (card) => card.roleTags.includes('Boss Card') || card.roleTags.includes('Win Condition')) < 5) warnings.push('You are ramping, but your payoff package is too small.')
  if (removalScore >= 35 && boardPressureScore < 25) warnings.push('You have removal, but not enough pressure to close games.')
  if (attackTimingCount >= 10) warnings.push('Too many effects want to happen on attack. Your sequencing may get crowded.')
  if ((tagCounts['Leader Synergy'] || 0) >= 8) warnings.push('Your effects support the Leader plan well.')
  if (resourceStrain >= 10) warnings.push('Your effects are powerful, but they are resource-hungry.')

  const primaryThemes = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([tag, count]) => ({ tag, count }))

  const identity = primaryThemes.length
    ? primaryThemes.map((item) => item.tag).slice(0, 3).join(' / ')
    : 'Low-text fair cards'

  const qualityScore = clampNumber(
    5 +
      Math.min(handAdvantageScore, 30) * 0.18 +
      Math.min(removalScore, 35) * 0.13 +
      Math.min(boardPressureScore, 35) * 0.13 +
      Math.min(tempoScore, 30) * 0.12 +
      Math.min(tagCounts['Leader Synergy'] || 0, 12) * 0.45 -
      conditionalRisk * 0.25 -
      resourceStrain * 0.2,
    0,
    14
  )

  return {
    identity,
    primaryThemes,
    tagCounts,
    timingCounts,
    costCounts,
    handAdvantageScore: Math.round(handAdvantageScore),
    removalScore: Math.round(removalScore),
    boardPressureScore: Math.round(boardPressureScore),
    tempoScore: Math.round(tempoScore),
    conditionalRisk,
    resourceStrain,
    sequencingDifficulty: Math.round(sequencingDifficulty),
    warnings: warnings.length ? warnings : ['Effect package has a readable plan. Now test whether the sequencing actually behaves.'],
    qualityScore
  }
}

export function calculateBrickRisk(deck, curve = analyzeCostCurve(deck), counters = analyzeCounterPackage(deck), roleBreakdown = analyzeRoles(deck), effects = analyzeEffectPackage(deck)) {
  const normalized = normalizeDeck(deck)
  const oneOfCount = normalized.cards.filter((card) => Number(card.quantity) === 1).length
  const searcherCount = countCards(normalized, (card) => card.roleTags.includes('Searcher') || card.effectTags.includes('Search'))
  const highRiskCount = countCards(normalized, (card) => card.roleTags.includes('High Risk') || card.roleTags.includes('Brick') || card.effectTags.includes('High Risk') || card.effectRisk === 'High')

  let points = 0
  if (curve.highCostCount >= 10) points += 25
  else if (curve.highCostCount >= 7) points += 12

  if (curve.earlyCount < 10) points += 25
  else if (curve.earlyCount < 14) points += 12

  if (counters.noCounterCount > 26) points += 18
  else if (counters.noCounterCount > 20) points += 8

  if (searcherCount < 4) points += 15
  else if (searcherCount < 8) points += 7

  if (oneOfCount >= 8) points += 10
  else if (oneOfCount >= 5) points += 5

  if (highRiskCount >= 8) points += 12
  else if (highRiskCount >= 4) points += 6

  if (effects.conditionalRisk >= 10) points += 10
  if (effects.resourceStrain >= 10 && effects.handAdvantageScore < 30) points += 10

  const score = clampNumber(points, 0, 100)
  const label = score >= 75 ? 'Critical' : score >= 50 ? 'High' : score >= 25 ? 'Medium' : 'Low'
  const tone = label === 'Low' ? 'success' : label === 'Medium' ? 'warning' : 'danger'

  return {
    score,
    label,
    tone,
    factors: {
      highCostCount: curve.highCostCount,
      earlyCount: curve.earlyCount,
      noCounterCount: counters.noCounterCount,
      searcherCount,
      oneOfCount,
      highRiskCount,
      conditionalRisk: effects.conditionalRisk,
      resourceStrain: effects.resourceStrain,
      roleBreakdown
    }
  }
}

export function calculateDeckHealth(deck) {
  const normalized = normalizeDeck(deck)
  const legality = checkDeckLegality(normalized)
  const curve = analyzeCostCurve(normalized)
  const counters = analyzeCounterPackage(normalized)
  const roles = analyzeRoles(normalized)
  const effects = analyzeEffectPackage(normalized)
  const brickRisk = calculateBrickRisk(normalized, curve, counters, roles, effects)
  const totalCards = legality.totalCards

  const searcherCount = countCards(normalized, (card) => card.roleTags.includes('Searcher') || card.effectTags.includes('Search'))
  const finisherCount = countCards(
    normalized,
    (card) => card.roleTags.includes('Finisher') || card.roleTags.includes('Boss Card') || card.roleTags.includes('Win Condition') || card.effectTags.includes('Pressure')
  )
  const synergyCount = countCards(normalized, (card) => card.roleTags.includes('Leader Synergy') || card.effectTags.includes('Leader Synergy'))
  const oneOfCount = normalized.cards.filter((card) => Number(card.quantity) === 1).length

  const legalityPoints = legality.isLegal ? 15 : Math.max(0, 15 - legality.errors.length * 4)
  const curvePoints = clampNumber(15 - Math.abs(curve.earlyCount - 16) * 0.55 - Math.max(0, curve.highCostCount - 8) * 1.05, 0, 15)
  const counterPoints = clampNumber(counters.counterCount * 0.28 + counters.twoKCounterCount * 0.5 - Math.max(0, counters.noCounterCount - 22) * 0.2, 0, 12)
  const earlyGamePoints = clampNumber(curve.earlyCount * 0.68 + searcherCount * 0.28 - Math.max(0, curve.earlyCount < 10 ? 3 : 0), 0, 12)
  const consistencyPoints = clampNumber(5 + searcherCount * 0.6 - oneOfCount * 0.65 + (totalCards === 50 ? 2 : 0), 0, 12)
  const winConditionPoints = clampNumber(finisherCount * 1.05 + countRole(roles, 'Win Condition') * 1.1, 0, 10)
  const synergyPoints = clampNumber(synergyCount * 0.7 + Math.min(effects.tagCounts['Leader Synergy'] || 0, 8) * 0.3, 0, 10)
  const effectQualityPoints = clampNumber(effects.qualityScore, 0, 14)

  let total = Math.round(
    legalityPoints +
      curvePoints +
      counterPoints +
      earlyGamePoints +
      consistencyPoints +
      winConditionPoints +
      synergyPoints +
      effectQualityPoints
  )

  if (!legality.isLegal) total = Math.min(total, 50)

  const label = getScoreLabel(total)
  const breakdown = [
    { label: 'Legality', value: Math.round(legalityPoints), max: 15 },
    { label: 'Curve', value: Math.round(curvePoints), max: 15 },
    { label: 'Counter package', value: Math.round(counterPoints), max: 12 },
    { label: 'Early game', value: Math.round(earlyGamePoints), max: 12 },
    { label: 'Consistency', value: Math.round(consistencyPoints), max: 12 },
    { label: 'Win condition', value: Math.round(winConditionPoints), max: 10 },
    { label: 'Synergy', value: Math.round(synergyPoints), max: 10 },
    { label: 'Effect quality', value: Math.round(effectQualityPoints), max: 14 }
  ]

  return {
    score: total,
    label,
    breakdown,
    topReason: getTopLowReason({ legality, curve, counters, brickRisk, searcherCount, finisherCount, effects }),
    legality,
    curve,
    counters,
    roles,
    effects,
    brickRisk,
    counts: {
      totalCards,
      searcherCount,
      finisherCount,
      synergyCount,
      oneOfCount
    }
  }
}

export function analyzeDeckPro(deck) {
  const normalized = normalizeDeck(deck)
  const health = calculateDeckHealth(normalized)
  const topProblems = buildTopProblems(normalized, health)
  const suggestedFixes = buildSuggestedFixes(normalized, health)
  const coach = buildCoachPanel(normalized, health)

  return {
    deck: normalized,
    ...health,
    topProblems,
    suggestedFixes,
    coach,
    summary: buildCoachSummary(normalized, health)
  }
}

export function buildCoachPanel(deck, analysis = calculateDeckHealth(deck)) {
  const working = []
  const risky = []
  const fixFirst = []
  const suggestedAdds = []
  const suggestedCuts = []

  if (analysis.curve.lateCount >= 6) working.push('Your late game has real closing power.')
  if (analysis.counters.twoKCounterCount >= 8) working.push('Your 2k counter count can actually bail you out.')
  if (analysis.counts.searcherCount >= 6) working.push('You have enough search/draw tools to find a plan.')
  if (countRole(analysis.roles, 'Leader Synergy') || analysis.counts.synergyCount >= 4) working.push('Leader synergy is showing up in the card roles.')
  if (analysis.effects.removalScore >= 30) working.push('Your effects can actually answer a board instead of politely watching it win.')
  if (analysis.effects.boardPressureScore >= 30) working.push('Your pressure effects can close games if the curve lets them breathe.')

  if (analysis.curve.earlyCount < 14) risky.push(`You only have ${analysis.curve.earlyCount} early plays. That is how opening hands become jump scares.`)
  if (analysis.curve.highCostCount >= 10) risky.push('Your top end is packed. The deck is not cursed, the curve is.')
  if (analysis.counters.noCounterCount > 24) risky.push('Too many no-counter cards means your hand defends like wet cardboard.')
  if (analysis.counts.searcherCount < 4) risky.push('No search package means you are asking your deck to magically behave.')
  if (analysis.effects.conditionalRisk >= 10) risky.push('Your effects are strong, but half of them need a perfect board state. That is not a strategy, that is a group project.')
  if (analysis.effects.resourceStrain >= 8) risky.push('You are paying discard costs like you have a sponsorship from the trash pile.')

  if (analysis.curve.earlyCount < 14) fixFirst.push('Add more 1 to 3 cost cards before adding more finishers.')
  else if (analysis.counters.twoKCounterCount < 8) fixFirst.push('Fix the 2k counter package before blaming the matchup.')
  else if (analysis.effects.handAdvantageScore < 25 && analysis.effects.resourceStrain >= 8) fixFirst.push('Add draw/search before adding more discard costs.')
  else if (analysis.counts.finisherCount < 4) fixFirst.push('Clarify how this deck closes games.')
  else fixFirst.push('Run hand tests and tune the cards that keep underperforming.')

  if (analysis.curve.earlyCount < 16) suggestedAdds.push('2 to 4 more early Characters with counter value.')
  if (analysis.counts.searcherCount < 6) suggestedAdds.push('More searchers, draw tools, or cards that smooth awkward hands.')
  if (analysis.counters.twoKCounterCount < 8) suggestedAdds.push('More 2k counters that still support your Leader plan.')
  if (analysis.counts.finisherCount < 4) suggestedAdds.push('A clear finisher or win condition package.')
  if (analysis.effects.removalScore < 22) suggestedAdds.push('More interaction effects that remove, rest, or bounce threats.')
  if (analysis.effects.boardPressureScore < 24) suggestedAdds.push('More pressure effects so removal turns into winning, not just delaying.')

  if (analysis.curve.highCostCount >= 9) suggestedCuts.push('Expensive no-counter cards that do not support your Leader plan.')
  if (analysis.counters.noCounterCount > 24) suggestedCuts.push('Low-impact no-counter cards pretending to be tech.')
  if (analysis.counts.oneOfCount >= 6) suggestedCuts.push('Random one-of cards unless they solve a real matchup problem.')
  if (analysis.effects.conditionalRisk >= 10) suggestedCuts.push('Conditional effects that need three things to go right before they matter.')
  if (!suggestedCuts.length) suggestedCuts.push('Nothing obvious. Cut the cards your journal keeps roasting.')

  return {
    working: working.length ? working : ['The shell exists. Now make every slot earn rent.'],
    risky: risky.length ? risky : ['This deck is legal, but it is not innocent. Test the hands.'],
    fixFirst,
    suggestedAdds,
    suggestedCuts
  }
}

export function buildTopProblems(deck, analysis = calculateDeckHealth(deck)) {
  const problems = []

  if (!analysis.legality.isLegal) {
    problems.push(analysis.legality.issues[0]?.message || 'The deck is illegal.')
  }

  if (analysis.curve.earlyCount < 14) {
    problems.push('Your late game is stacked, but your early game is basically a folding chair.')
  }

  if (analysis.curve.highCostCount >= 10) {
    problems.push('Too many cards do not matter until turn 4 or later.')
  }

  if (analysis.counters.twoKCounterCount < 8) {
    problems.push('Your 2k counter count is light.')
  }

  if (analysis.counts.searcherCount < 4) {
    problems.push('The deck lacks searchers, so consistency is shaky.')
  }

  if (analysis.effects.conditionalRisk >= 10) {
    problems.push('Too many effects need setup before they matter.')
  }

  if (analysis.effects.resourceStrain >= 8 && analysis.effects.handAdvantageScore < 28) {
    problems.push('Resource costs are heavy, but draw/search does not pay the bill.')
  }

  if (analysis.counts.finisherCount < 4) {
    problems.push('Win condition clarity is low.')
  }

  if (problems.length === 0) {
    problems.push('No structural emergency. Now tune matchup slots and sequencing.')
  }

  return problems.slice(0, 3)
}

export function buildSuggestedFixes(deck, analysis = calculateDeckHealth(deck)) {
  const fixes = []

  if (!analysis.legality.isLegal) fixes.push('Fix legality first. No amount of spice matters if the deck cannot be sleeved.')
  if (analysis.curve.earlyCount < 14) fixes.push('Add early Characters with useful counters or search text.')
  if (analysis.curve.highCostCount >= 10) fixes.push('Cut 2 to 4 expensive no-counter cards.')
  if (analysis.counters.twoKCounterCount < 8) fixes.push('Add more 2k counters that still fit the plan.')
  if (analysis.counts.searcherCount < 4) fixes.push('Add search/draw roles before adding more finishers.')
  if (analysis.effects.conditionalRisk >= 10) fixes.push('Trim effects that only work with perfect setup.')
  if (analysis.effects.resourceStrain >= 8 && analysis.effects.handAdvantageScore < 28) fixes.push('Balance discard/return DON costs with more draw, search, or filtering.')
  if (analysis.effects.removalScore >= 30 && analysis.effects.boardPressureScore < 24) fixes.push('Pair removal with pressure so you are not just cleaning up while losing slowly.')
  if (analysis.counts.finisherCount < 4) fixes.push('Choose a real closing package and support it.')

  return fixes.length ? fixes.slice(0, 5) : ['Run 10 opening hands and cut whatever keeps making you sigh.']
}

export function buildCoachSummary(deck, analysis = calculateDeckHealth(deck)) {
  if (!analysis.legality.isLegal) {
    return 'Fix the illegal parts first. The deck cannot go bounty hunting while wearing fake credentials.'
  }

  if (analysis.curve.highCostCount >= 9 && analysis.curve.earlyCount < 14) {
    return 'Your deck has a strong late game, but your early game is basically missing. You have too many cards that do not matter until turn 4 or later. Fix the early curve before adding more finishers.'
  }

  if (analysis.effects.conditionalRisk >= 10) {
    return 'Your effects are powerful, but too many ask for the stars to align. Cut the group-project cards before they brick another opener.'
  }

  if (analysis.counters.noCounterCount > 24) {
    return 'You added another expensive no-counter card. Brave. Concerning, but brave. Trim the cards that look cool but never protect your life.'
  }

  if (analysis.score >= 85) {
    return 'This deck is close to locals ready. Stop tweaking for vibes and start proving it with hand tests.'
  }

  if (analysis.score >= 70) {
    return 'Solid shell. It has a plan, but some ratios still look like they were negotiated during a storm.'
  }

  return 'There is a deck in here, but it needs fewer passengers and more cards with jobs.'
}

export function getCardIssues(card, deck, legality = checkDeckLegality(deck)) {
  const normalized = normalizeCard(card)

  return legality.issues
    .filter((issue) => issue.cardId === normalized.id || (issue.cardNumber && issue.cardNumber === normalized.cardNumber))
    .map((issue) => issue.message)
}

export function duplicateDeck(deck) {
  const normalized = normalizeDeck(deck)
  const now = new Date().toISOString()

  return {
    ...normalized,
    id: createId('deck'),
    name: `${normalized.name} Copy`,
    createdAt: now,
    updatedAt: now,
    lastEdited: 'Just now',
    cards: normalized.cards.map((card) => ({
      ...card,
      id: createId('card')
    }))
  }
}

export function expandDeckCards(deck) {
  return normalizeDeck(deck).cards.flatMap((card) =>
    Array.from({ length: Number(card.quantity || 0) }, (_, index) => ({
      ...card,
      instanceId: `${card.id}-${index}`
    }))
  )
}

export function shuffleCards(cards) {
  const nextCards = [...cards]
  for (let index = nextCards.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[nextCards[index], nextCards[randomIndex]] = [nextCards[randomIndex], nextCards[index]]
  }
  return nextCards
}

export function drawOpeningHand(deck) {
  return shuffleCards(expandDeckCards(deck)).slice(0, 5)
}

export function rateOpeningHand(hand, deck, wentFirst = true) {
  const normalizedDeck = normalizeDeck(deck)
  const safeHand = hand.map(normalizeCard)
  const earlyCards = safeHand.filter((card) => card.cost >= 1 && card.cost <= 3 && card.type === 'Character')
  const highCostCards = safeHand.filter((card) => card.cost >= 6)
  const counters = safeHand.filter((card) => Number(card.counter) > 0 || card.roleTags.includes('1k Counter') || card.roleTags.includes('2k Counter'))
  const twoKCounter = safeHand.some((card) => Number(card.counter) >= 2000 || card.roleTags.includes('2k Counter'))
  const searcher = safeHand.some((card) => card.roleTags.includes('Searcher') || card.effectTags.includes('Search'))
  const playableByTurnThree = safeHand.filter((card) => Number(card.cost) <= 3).length
  const synergyCard = safeHand.some((card) => card.roleTags.includes('Leader Synergy') || card.effectTags.includes('Leader Synergy'))
  const eventsOrStages = safeHand.filter((card) => ['Event', 'Stage'].includes(card.type)).length
  const costs = safeHand.map((card) => Number(card.cost))
  const balancedCurve = costs.some((cost) => cost <= 2) && costs.some((cost) => cost >= 3 && cost <= 5)
  const noBoardDevelopment = eventsOrStages >= 3 && earlyCards.length === 0
  const uniqueNames = new Set(safeHand.map((card) => card.name)).size

  let score = 50
  const positives = []
  const warnings = []

  if (earlyCards.length >= 1) {
    score += 15
    positives.push('Early play quality: you have at least one real early Character.')
  } else {
    score -= 12
    warnings.push('Early play quality: missing. First turns may be a guided tour of nothing.')
  }

  if (searcher) {
    score += 12
    positives.push('Searcher availability: online. The hand has a plan instead of vibes.')
  } else {
    warnings.push('Searcher availability: none.')
  }

  if (twoKCounter) {
    score += 10
    positives.push('Counter power: a 2k counter gives flexible defense.')
  }

  if (playableByTurnThree >= 2) {
    score += 8
    positives.push('Curve quality: at least two cards are playable by turn 2 or 3.')
  } else {
    score -= 10
    warnings.push('Curve quality: no clear turn 1 or turn 2 action.')
  }

  if (synergyCard) {
    score += 8
    positives.push(`Leader synergy: ${normalizedDeck.leaderInfo.name || normalizedDeck.leader} has a support piece early.`)
  } else {
    warnings.push('Leader synergy: none shown in this hand.')
  }

  if (balancedCurve) {
    score += 5
    positives.push('Curve quality: balanced enough to avoid awkward passes.')
  }

  if (highCostCards.length >= 3) {
    score -= 15
    warnings.push('Brick risk: three or more high-cost cards is deck jail.')
  }

  if (counters.length === 0) {
    score -= 10
    warnings.push('Counter power: no counter value means every attack gets louder.')
  }

  if (noBoardDevelopment) {
    score -= 8
    warnings.push('Brick risk: mostly Events or Stages with no board development.')
  }

  if (uniqueNames <= 3 && !searcher) {
    score -= 8
    warnings.push('Overall plan: this hand depends on drawing one specific card. That is a prayer, not a plan.')
  }

  score += wentFirst ? 0 : 3
  score = clampNumber(score, 0, 100)

  const rating = getHandRating(score)
  const recommendation = rating === 'Snap Keep' || rating === 'Keep' ? 'Keep' : rating === 'Risky Keep' ? 'Not Sure' : 'Mulligan'

  return {
    score,
    rating,
    recommendation,
    summary: getHandSummary(rating),
    feedback: [
      {
        label: 'Early play quality',
        value: earlyCards.length ? `${earlyCards.length} early Character(s)` : 'Missing',
        status: earlyCards.length ? 'good' : 'bad'
      },
      {
        label: 'Searcher availability',
        value: searcher ? 'Found' : 'None',
        status: searcher ? 'good' : 'warn'
      },
      {
        label: 'Counter power',
        value: counters.length ? `${counters.length} counter card(s)` : 'None',
        status: counters.length ? 'good' : 'bad'
      },
      {
        label: 'Curve quality',
        value: balancedCurve ? 'Playable' : 'Awkward',
        status: balancedCurve ? 'good' : 'warn'
      },
      {
        label: 'Brick risk',
        value: highCostCards.length >= 3 ? 'High' : highCostCards.length >= 2 ? 'Medium' : 'Low',
        status: highCostCards.length >= 3 ? 'bad' : highCostCards.length >= 2 ? 'warn' : 'good'
      },
      {
        label: 'Leader synergy',
        value: synergyCard ? 'Found' : 'None',
        status: synergyCard ? 'good' : 'warn'
      },
      {
        label: 'Overall recommendation',
        value: recommendation,
        status: recommendation === 'Keep' ? 'good' : recommendation === 'Not Sure' ? 'warn' : 'bad'
      }
    ],
    positives,
    warnings
  }
}

export function getHandRating(score) {
  if (score >= 85) return 'Snap Keep'
  if (score >= 70) return 'Keep'
  if (score >= 55) return 'Risky Keep'
  if (score >= 40) return 'Mulligan'
  return 'Hard Mulligan'
}

export function getHandSummary(rating) {
  const copy = {
    'Snap Keep': 'Good keep. You have early board, counter power, and a playable curve.',
    Keep: 'Keep it. This hand has a plan and enough tools to start clean.',
    'Risky Keep': 'Risky keep. It works if you draw early, but that is not a plan, that is a prayer.',
    Mulligan: 'This hand is doing absolutely nothing until turn 4. Mulligan it.',
    'Hard Mulligan': 'This hand has no plan. Send it back before it steals a match slip.'
  }

  return copy[rating] || copy.Mulligan
}

export function parseEffectText(text = '') {
  const source = String(text || '')
  const lower = source.toLowerCase()
  const tags = []
  const timings = []
  const costs = []
  let target = 'Self'
  let risk = 'Low'
  let requiresCondition = false
  const conditionNotes = []

  function addTag(...nextTags) {
    tags.push(...nextTags)
  }

  function addTiming(...nextTimings) {
    timings.push(...nextTimings)
  }

  function addCost(...nextCosts) {
    costs.push(...nextCosts)
  }

  if (/\bdraw\b/i.test(source)) addTag('Draw', 'Hand Advantage')
  if (/\btrash\b|\bdiscard\b/i.test(source)) {
    addTag('Discard', 'Resource Negative')
    addCost('Discard card')
  }
  if (/\bko\b/i.test(source)) addTag('KO', 'Removal', 'Board Control')
  if (/\brest\b/i.test(source)) addTag('Rest', 'Board Control')
  if (/\breturn\b/i.test(source)) addTag('Bounce')
  if (/\bdon!!|\bdon\b/i.test(source)) {
    if (/attach|attached|x\d/i.test(source)) {
      addTag('Power Boost')
      addTiming('DON Attached')
      addCost('Attach DON')
    } else if (/add|active|return/i.test(source)) {
      addTag('Ramp')
      addCost('Return DON')
    }
  }
  if (/search|look at/i.test(source)) addTag('Search', 'Deck Filtering')
  if (/trigger/i.test(source)) {
    addTag('Trigger Value')
    addTiming('Trigger')
  }
  if (/blocker/i.test(source)) {
    addTag('Blocker', 'Defensive Tool')
    addTiming('Blocker')
  }
  if (/rush/i.test(source)) addTag('Rush', 'Board Pressure', 'Pressure')
  if (/banish/i.test(source)) addTag('Banish', 'Pressure')
  if (/double attack/i.test(source)) addTag('Double Attack', 'Pressure')
  if (/cost of|cost-?based/i.test(source)) {
    addTag('Cost-based Target')
    target = 'Cost-based Character'
  }
  if (/power/i.test(source)) {
    addTag('Power-based Target')
    if (target === 'Self') target = 'Power-based Character'
  }
  if (/on play/i.test(source)) addTiming('On Play')
  if (/when attacking/i.test(source)) addTiming('When Attacking')
  if (/activate:\s*main|activate main/i.test(source)) addTiming('Activate Main')
  if (/once per turn/i.test(source)) addTiming('Once Per Turn')
  if (/on ko/i.test(source)) addTiming('On KO')
  if (/end of (your )?turn/i.test(source)) addTiming('End of Turn')
  if (/opponent'?s turn|opponent turn/i.test(source)) addTiming('Opponent Turn')
  if (/counter/i.test(source)) addTiming('Counter')
  if (/leader/i.test(source)) {
    addTag('Leader Synergy')
    addCost('Requires specific Leader')
    if (target === 'Self') target = 'My Leader'
  }
  if (/your opponent|opponent/i.test(source)) {
    if (target === 'Self') target = 'Opponent Character'
  }
  if (/life/i.test(source)) {
    target = 'Life'
    if (/add.*life|life.*add/i.test(source)) addTag('Life Add', 'Recovery')
    if (/take.*life|life.*take|trash.*life/i.test(source)) addTag('Life Take', 'High Risk')
  }
  if (/hand/i.test(source)) target = 'Hand'
  if (/deck/i.test(source)) target = 'Deck'
  if (/trash/i.test(source)) target = 'Trash'
  if (/all of your characters|your characters|character/i.test(source)) target = target === 'Self' ? 'Any Character' : target
  if (/if |when you have|requires|only if|or less|or more|up to|then/i.test(source)) {
    addTag('Conditional')
    requiresCondition = true
    risk = 'Medium'
    conditionNotes.push('Effect appears conditional. Check setup requirements before relying on it.')
  }
  if (/lose life|trash.*your|discard.*\d|return.*don/i.test(source)) {
    risk = 'High'
    addTag('High Risk')
  }
  if (!timings.length && source.trim()) addTiming('Static/Passive')
  if (!costs.length) addCost('None')

  return {
    effectTags: uniqueArray(tags.filter((tag) => EFFECT_TAGS.includes(tag))),
    effectTiming: uniqueArray(timings.filter((timing) => EFFECT_TIMINGS.includes(timing))),
    effectCost: uniqueArray(costs.filter((cost) => EFFECT_COSTS.includes(cost))),
    effectTarget: EFFECT_TARGETS.includes(target) ? target : 'Self',
    effectRisk: risk,
    requiresCondition,
    conditionNotes: conditionNotes.join(' ')
  }
}

export async function fetchOptcgCard(cardNumber) {
  const normalizedNumber = normalizeCardNumber(cardNumber)

  if (!validateCardNumber(normalizedNumber)) {
    const error = new Error('Invalid card number. Try a format like OP01-001.')
    error.code = 'INVALID_CARD_NUMBER'
    throw error
  }

  const cached = getCachedCard(normalizedNumber)
  if (cached) return { card: cached, fromCache: true }

  const response = await fetch(`${OPTCG_CARD_ENDPOINT}/${encodeURIComponent(normalizedNumber)}/`, {
    headers: {
      Accept: 'application/json'
    }
  })

  if (!response.ok) {
    const error = new Error(response.status === 404 ? 'Card not found.' : 'OPTCG API unavailable.')
    error.code = response.status === 404 ? 'CARD_NOT_FOUND' : 'API_UNAVAILABLE'
    throw error
  }

  const data = await response.json()
  const records = Array.isArray(data) ? data : [data]
  const record = records.find((item) => item && !String(item.card_name || '').toLowerCase().includes('parallel')) || records[0]

  if (!record || !record.card_set_id) {
    const error = new Error('Card not found.')
    error.code = 'CARD_NOT_FOUND'
    throw error
  }

  const card = normalizeOptcgCard(record)
  cacheCard(card)
  return { card, fromCache: false }
}

export function normalizeOptcgCard(record = {}) {
  const effectText = record.card_text || ''
  const parsed = parseEffectText(effectText)
  const type = normalizeCardType(record.card_type)
  const color = normalizeColors(record.card_color)[0] || 'Red'
  const roleTags = inferRoleTagsFromCard({
    type,
    cost: record.card_cost,
    counter: record.counter_amount,
    effectText,
    cardType: record.card_type
  })

  return normalizeCard({
    id: createId('card'),
    name: stripVariantName(record.card_name || ''),
    cardNumber: record.card_set_id || '',
    quantity: 1,
    color,
    type,
    cost: record.card_cost ?? 0,
    power: record.card_power ?? 0,
    counter: record.counter_amount ?? 0,
    roleTags,
    notes: '',
    effectText,
    effectSummary: summarizeEffect(effectText),
    effectTags: parsed.effectTags,
    effectTiming: parsed.effectTiming,
    effectCost: parsed.effectCost,
    effectTarget: parsed.effectTarget,
    effectRisk: parsed.effectRisk,
    requiresCondition: parsed.requiresCondition,
    conditionNotes: parsed.conditionNotes,
    set: record.set_name || record.set_id || '',
    rarity: record.rarity || '',
    source: 'OPTCG API',
    fetchedAt: new Date().toISOString()
  })
}

export function validateCardNumber(cardNumber) {
  return /^[A-Z]{2,4}\d{0,2}-\d{3}$/i.test(String(cardNumber || '').trim())
}

export function normalizeCardNumber(cardNumber) {
  return String(cardNumber || '').trim().toUpperCase().replace(/\s+/g, '')
}

export function loadCardCache() {
  if (typeof localStorage === 'undefined') return {}

  try {
    const cached = localStorage.getItem(CARD_CACHE_KEY)
    return cached ? JSON.parse(cached) : {}
  } catch {
    return {}
  }
}

export function saveCardCache(cache) {
  if (typeof localStorage === 'undefined') return

  try {
    localStorage.setItem(CARD_CACHE_KEY, JSON.stringify(cache))
  } catch {
    // localStorage can fail in private mode. Manual entry still works.
  }
}

export function getCachedCard(cardNumber) {
  const cache = loadCardCache()
  return cache[normalizeCardNumber(cardNumber)] || null
}

export function cacheCard(card) {
  const normalized = normalizeCard(card)
  const cache = loadCardCache()
  cache[normalized.cardNumber] = {
    cardNumber: normalized.cardNumber,
    name: normalized.name,
    color: normalized.color,
    type: normalized.type,
    cost: normalized.cost,
    power: normalized.power,
    counter: normalized.counter,
    effectText: normalized.effectText,
    effectSummary: normalized.effectSummary,
    effectTags: normalized.effectTags,
    effectTiming: normalized.effectTiming,
    effectCost: normalized.effectCost,
    effectTarget: normalized.effectTarget,
    effectRisk: normalized.effectRisk,
    effectSynergyTags: normalized.effectSynergyTags,
    requiresCondition: normalized.requiresCondition,
    conditionNotes: normalized.conditionNotes,
    set: normalized.set,
    rarity: normalized.rarity,
    source: normalized.source || 'OPTCG API',
    fetchedAt: normalized.fetchedAt || new Date().toISOString()
  }
  saveCardCache(cache)
  return cache[normalized.cardNumber]
}

export function countCards(deck, predicate) {
  return normalizeDeck(deck).cards.reduce((sum, card) => sum + (predicate(card) ? Number(card.quantity || 0) : 0), 0)
}

function inferRoleTagsFromCard({ type, cost, counter, effectText }) {
  const parsed = parseEffectText(effectText)
  const tags = []

  if (Number(cost) >= 1 && Number(cost) <= 3 && type === 'Character') tags.push('Early Play')
  if (Number(cost) >= 4 && Number(cost) <= 5) tags.push('Midgame')
  if (Number(cost) >= 6) tags.push('Boss Card')
  if (Number(counter) === 1000) tags.push('1k Counter')
  if (Number(counter) === 2000) tags.push('2k Counter')
  if (!Number(counter)) tags.push('No Counter')
  if (type === 'Event') tags.push('Event')
  if (type === 'Stage') tags.push('Stage')
  if (parsed.effectTags.includes('Search')) tags.push('Searcher')
  if (parsed.effectTags.includes('Draw')) tags.push('Draw')
  if (parsed.effectTags.includes('KO') || parsed.effectTags.includes('Removal')) tags.push('Removal', 'KO Effect')
  if (parsed.effectTags.includes('Rest')) tags.push('Rest Effect')
  if (parsed.effectTags.includes('Ramp')) tags.push('Ramp')
  if (parsed.effectTags.includes('Blocker')) tags.push('Blocker', 'Defensive Tool')
  if (parsed.effectTags.includes('Rush')) tags.push('Rush', 'Board Pressure')
  if (parsed.effectTags.includes('Pressure')) tags.push('Board Pressure')
  if (parsed.effectTags.includes('Leader Synergy')) tags.push('Leader Synergy')
  if (parsed.effectTags.includes('High Risk') || parsed.effectRisk === 'High') tags.push('High Risk')
  if (parsed.effectTags.includes('Double Attack') || parsed.effectTags.includes('Banish')) tags.push('Finisher', 'Win Condition')

  return uniqueArray(tags)
}

function inferEffectTagsFromRoles(roleTags = []) {
  const tags = []

  if (roleTags.includes('Searcher')) tags.push('Search', 'Deck Filtering')
  if (roleTags.includes('Draw')) tags.push('Draw', 'Hand Advantage')
  if (roleTags.includes('Removal')) tags.push('Removal', 'Board Control')
  if (roleTags.includes('KO Effect')) tags.push('KO', 'Removal')
  if (roleTags.includes('Rest Effect')) tags.push('Rest', 'Board Control')
  if (roleTags.includes('Ramp')) tags.push('Ramp')
  if (roleTags.includes('Blocker')) tags.push('Blocker', 'Defensive Tool')
  if (roleTags.includes('Rush')) tags.push('Rush', 'Board Pressure', 'Pressure')
  if (roleTags.includes('Board Pressure')) tags.push('Board Pressure', 'Pressure')
  if (roleTags.includes('Defensive Tool')) tags.push('Protection', 'Defensive Tool')
  if (roleTags.includes('Combo Piece')) tags.push('Combo Piece')
  if (roleTags.includes('Leader Synergy')) tags.push('Leader Synergy')
  if (roleTags.includes('High Risk') || roleTags.includes('Brick')) tags.push('High Risk', 'Conditional')
  if (roleTags.includes('Win Condition') || roleTags.includes('Finisher')) tags.push('Pressure')
  if (roleTags.includes('Life Manipulation')) tags.push('Life Add', 'Life Take')

  return uniqueArray(tags)
}

function inferEffectSynergyTags(effectTags, roleTags) {
  const tags = []
  if (effectTags.includes('Search') || roleTags.includes('Searcher')) tags.push('Consistency')
  if (effectTags.includes('Removal') || roleTags.includes('Removal')) tags.push('Control')
  if (effectTags.includes('Pressure') || roleTags.includes('Board Pressure')) tags.push('Pressure')
  if (effectTags.includes('Leader Synergy') || roleTags.includes('Leader Synergy')) tags.push('Leader Plan')
  return tags
}

function countRole(roles, roleName) {
  return roles.find((item) => item.role === roleName)?.count || 0
}

function getScoreLabel(score) {
  if (score >= 90) return 'Locals Ready'
  if (score >= 75) return 'Solid Build'
  if (score >= 60) return 'Playable But Risky'
  if (score >= 40) return 'Needs Work'
  return 'Deck Emergency'
}

function getTopLowReason({ legality, curve, counters, brickRisk, searcherCount, finisherCount, effects }) {
  if (!legality.isLegal) return legality.issues[0]?.message || 'Deck has legality problems.'
  if (curve.earlyCount < 14) return 'Early game is too thin.'
  if (curve.highCostCount >= 10) return 'Too many high-cost cards.'
  if (counters.twoKCounterCount < 8) return 'Not enough 2k counters.'
  if (searcherCount < 4) return 'Consistency tools are missing.'
  if (effects?.conditionalRisk >= 10) return 'Too many conditional effects.'
  if (effects?.resourceStrain >= 8 && effects?.handAdvantageScore < 28) return 'Resource strain is too high.'
  if (finisherCount < 4) return 'Win condition is unclear.'
  if (brickRisk.label === 'High' || brickRisk.label === 'Critical') return 'Brick risk is too high.'
  return 'No obvious disaster. Start testing specific matchups.'
}

function normalizeColors(value) {
  const values = Array.isArray(value) ? value : String(value || '').split(/[\/,\s]+/)
  return values
    .map((item) => String(item).trim())
    .filter(Boolean)
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
    .filter((item) => CARD_COLORS.includes(item))
}

function normalizeCardType(value) {
  const type = String(value || 'Character').trim()
  if (/don/i.test(type)) return 'DON!!'
  const normalized = type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  return CARD_TYPES.includes(normalized) ? normalized : 'Character'
}

function normalizeCounter(value) {
  const number = Number(value || 0)
  if (number >= 2000) return 2000
  if (number >= 1000) return 1000
  return 0
}

function summarizeEffect(text) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return ''
  return clean.length > 180 ? `${clean.slice(0, 177)}...` : clean
}

function stripVariantName(name) {
  return String(name || '').replace(/\s+\((Parallel|Alternate Art|Alt Art)\)$/i, '').trim()
}

function toArray(value) {
  if (!value) return []
  if (Array.isArray(value)) return value.filter(Boolean)
  return [value].filter(Boolean)
}

function uniqueArray(values) {
  return [...new Set(values.filter(Boolean))]
}

function formatRelativeDate(value) {
  if (!value) return 'Just now'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  const diff = Date.now() - date.getTime()
  const days = Math.floor(diff / 86400000)
  if (days <= 0) return 'Today'
  if (days === 1) return 'Yesterday'
  return `${days} days ago`
}

function clampNumber(value, min, max) {
  const number = Number(value)
  if (Number.isNaN(number)) return min
  return Math.max(min, Math.min(max, number))
}
