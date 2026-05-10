import { useEffect, useMemo, useState } from 'react'
import {
  DeckDoctorReport,
  DeckEditor,
  DecksDashboard,
  OpeningHandTester,
  copyDeck,
  makeNewDeck
} from '../components/deckbuilder/DeckBuilderPro.jsx'
import { normalizeDeck } from '../utils/deckBuilderPro.js'

export default function Decks({ decks, selectedDeckId, onNavigate, onSelectDeck, onDecksChange }) {
  const normalizedDecks = useMemo(() => decks.map(normalizeDeck), [decks])
  const firstDeckId = normalizedDecks[0]?.id || ''
  const [activeDeckId, setActiveDeckId] = useState(selectedDeckId || firstDeckId)
  const [mode, setMode] = useState('dashboard')

  useEffect(() => {
    if (selectedDeckId) setActiveDeckId(selectedDeckId)
  }, [selectedDeckId])

  useEffect(() => {
    if (!activeDeckId && firstDeckId) setActiveDeckId(firstDeckId)
  }, [activeDeckId, firstDeckId])

  const activeDeck = normalizedDecks.find((deck) => deck.id === activeDeckId) || normalizedDecks[0]

  function selectDeck(deckId) {
    setActiveDeckId(deckId)
    onSelectDeck(deckId)
  }

  function updateDeck(nextDeck) {
    const normalized = normalizeDeck(nextDeck)
    selectDeck(normalized.id)

    onDecksChange((currentDecks) => {
      const exists = currentDecks.some((deck) => deck.id === normalized.id)
      if (!exists) return [normalized, ...currentDecks]
      return currentDecks.map((deck) => (deck.id === normalized.id ? normalized : deck))
    })
  }

  function createDeck() {
    const nextDeck = makeNewDeck()
    onDecksChange((currentDecks) => [nextDeck, ...currentDecks])
    selectDeck(nextDeck.id)
    setMode('editor')
  }

  function editDeck(deckId) {
    selectDeck(deckId)
    setMode('editor')
  }

  function analyzeDeck(deckId) {
    selectDeck(deckId)
    setMode('report')
  }

  function testDeck(deckId) {
    selectDeck(deckId)
    setMode('hands')
  }

  function duplicateSelectedDeck(deckId) {
    const source = normalizedDecks.find((deck) => deck.id === deckId)
    if (!source) return

    const copy = copyDeck(source)
    onDecksChange((currentDecks) => [copy, ...currentDecks])
    selectDeck(copy.id)
    setMode('editor')
  }

  function deleteSelectedDeck(deckId) {
    const deckToDelete = normalizedDecks.find((deck) => deck.id === deckId)
    if (!deckToDelete) return

    const confirmed = window.confirm(`Delete "${deckToDelete.name}"? This only removes the local prototype copy.`)
    if (!confirmed) return

    const remainingDecks = normalizedDecks.filter((deck) => deck.id !== deckId)
    const nextDecks = remainingDecks.length ? remainingDecks : [makeNewDeck()]
    onDecksChange(nextDecks)
    const nextDeckId = nextDecks[0]?.id || ''
    setActiveDeckId(nextDeckId)
    if (nextDeckId) onSelectDeck(nextDeckId)
    setMode('dashboard')
  }

  if (mode === 'editor' && activeDeck) {
    return (
      <DeckEditor
        deck={activeDeck}
        onBack={() => setMode('dashboard')}
        onChangeDeck={updateDeck}
        onAnalyze={() => setMode('report')}
        onTestHands={() => setMode('hands')}
      />
    )
  }

  if (mode === 'report' && activeDeck) {
    return (
      <DeckDoctorReport
        deck={activeDeck}
        onBack={() => setMode('dashboard')}
        onEdit={() => setMode('editor')}
        onTestHands={() => setMode('hands')}
      />
    )
  }

  if (mode === 'hands' && activeDeck) {
    return (
      <OpeningHandTester
        deck={activeDeck}
        onBack={() => setMode('dashboard')}
        onEdit={() => setMode('editor')}
      />
    )
  }

  return (
    <DecksDashboard
      decks={normalizedDecks}
      onCreateDeck={createDeck}
      onEditDeck={editDeck}
      onAnalyzeDeck={analyzeDeck}
      onTestDeck={testDeck}
      onDuplicateDeck={duplicateSelectedDeck}
      onDeleteDeck={deleteSelectedDeck}
    />
  )
}
