import { useEffect, useState } from 'react'
import BottomNav from './components/BottomNav.jsx'
import { AppHeader } from './components/Primitives.jsx'
import { profileDefaults, sampleDecks, sampleJournalEntries } from './data/mockData.js'
import Decks from './pages/Decks.jsx'
import Doctor from './pages/Doctor.jsx'
import Gym from './pages/Gym.jsx'
import Home from './pages/Home.jsx'
import Journal from './pages/Journal.jsx'
import Judge from './pages/Judge.jsx'
import Profile from './pages/Profile.jsx'
import { loadFromStorage, saveToStorage } from './utils/storage.js'

const storageKeys = {
  decks: 'bounty-lab:decks',
  journal: 'bounty-lab:journal',
  profile: 'bounty-lab:profile',
  training: 'bounty-lab:training',
  recentQuestions: 'bounty-lab:recent-questions',
  selectedDeck: 'bounty-lab:last-selected-deck'
}

const defaultTrainingStats = {
  handsPracticed: 0,
  streak: 1,
  lastPracticeDate: null,
  lastHandScore: null,
  lastChoice: null
}

const screenCopy = {
  home: {
    title: 'Bounty Lab',
    subtitle: 'Train smarter. Build cleaner. Stop punting games.'
  },
  judge: {
    title: 'Ask the Judge',
    subtitle: 'Clean rules answers without the table argument.'
  },
  gym: {
    title: 'Opening Hand Gym',
    subtitle: 'Practice keeps, mulligans, and bad-hand honesty.'
  },
  decks: {
    title: 'Decks',
    subtitle: 'Saved lists, quick actions, and structural reads.'
  },
  doctor: {
    title: 'Deck Doctor',
    subtitle: 'Find the weak spots before locals finds them for you.'
  },
  journal: {
    title: 'Battle Journal',
    subtitle: 'Track losses. Spot patterns. Fix the leak.'
  },
  profile: {
    title: 'Profile',
    subtitle: 'Training settings, goals, and disclaimers.'
  }
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState('home')
  const [previousScreen, setPreviousScreen] = useState('home')
  const [selectedDeckId, setSelectedDeckId] = useState(() => loadFromStorage(storageKeys.selectedDeck, sampleDecks[0].id))
  const [decks, setDecks] = useState(() => loadFromStorage(storageKeys.decks, sampleDecks))
  const [journalEntries, setJournalEntries] = useState(() =>
    loadFromStorage(storageKeys.journal, sampleJournalEntries)
  )
  const [profile, setProfile] = useState(() => loadFromStorage(storageKeys.profile, profileDefaults))
  const [trainingStats, setTrainingStats] = useState(() =>
    loadFromStorage(storageKeys.training, defaultTrainingStats)
  )
  const [recentQuestions, setRecentQuestions] = useState(() =>
    loadFromStorage(storageKeys.recentQuestions, [])
  )

  useEffect(() => saveToStorage(storageKeys.decks, decks), [decks])
  useEffect(() => saveToStorage(storageKeys.journal, journalEntries), [journalEntries])
  useEffect(() => saveToStorage(storageKeys.profile, profile), [profile])
  useEffect(() => saveToStorage(storageKeys.training, trainingStats), [trainingStats])
  useEffect(() => saveToStorage(storageKeys.recentQuestions, recentQuestions), [recentQuestions])
  useEffect(() => saveToStorage(storageKeys.selectedDeck, selectedDeckId), [selectedDeckId])

  function navigate(screen) {
    setPreviousScreen(activeScreen)
    setActiveScreen(screen)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openProfile() {
    setPreviousScreen(activeScreen)
    setActiveScreen('profile')
  }

  function recordQuestion(question) {
    setRecentQuestions((current) => [question, ...current.filter((item) => item !== question)].slice(0, 8))
  }

  function recordPractice(result, choice) {
    setTrainingStats((current) => ({
      ...current,
      handsPracticed: current.handsPracticed + 1,
      streak: Math.max(1, current.streak),
      lastPracticeDate: new Date().toISOString(),
      lastHandScore: result.score,
      lastChoice: choice
    }))
  }

  function addJournalEntry(entry) {
    setJournalEntries((current) => [entry, ...current])
  }

  const copy = screenCopy[activeScreen] || screenCopy.home

  return (
    <div className="app-shell min-h-screen text-paper">
      <div className="mx-auto min-h-screen max-w-xl px-4 pb-28 sm:px-6">
        <AppHeader title={copy.title} subtitle={copy.subtitle} onProfile={openProfile} />
        <main className="pt-5">
          {activeScreen === 'home' ? (
            <Home
              decks={decks}
              journalEntries={journalEntries}
              trainingStats={trainingStats}
              onNavigate={navigate}
            />
          ) : null}

          {activeScreen === 'judge' ? (
            <Judge recentQuestions={recentQuestions} onQuestionOpened={recordQuestion} />
          ) : null}

          {activeScreen === 'gym' ? (
            <Gym
              decks={decks}
              selectedDeckId={selectedDeckId}
              trainingStats={trainingStats}
              onPracticeComplete={recordPractice}
            />
          ) : null}

          {activeScreen === 'decks' ? (
            <Decks
              decks={decks}
              selectedDeckId={selectedDeckId}
              onNavigate={navigate}
              onSelectDeck={setSelectedDeckId}
              onDecksChange={setDecks}
            />
          ) : null}

          {activeScreen === 'doctor' ? (
            <Doctor
              decks={decks}
              selectedDeckId={selectedDeckId}
              onSelectDeck={setSelectedDeckId}
              onBack={() => navigate('decks')}
            />
          ) : null}

          {activeScreen === 'journal' ? (
            <Journal decks={decks} entries={journalEntries} onAddEntry={addJournalEntry} />
          ) : null}

          {activeScreen === 'profile' ? (
            <Profile
              profile={profile}
              decks={decks}
              trainingStats={trainingStats}
              onBack={() => navigate(previousScreen === 'profile' ? 'home' : previousScreen)}
            />
          ) : null}
        </main>
      </div>

      {activeScreen !== 'profile' ? <BottomNav activeScreen={activeScreen} onChange={navigate} /> : null}
    </div>
  )
}
