import { BookOpenCheck, Dumbbell, Home, Library, ScrollText } from 'lucide-react'

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'judge', label: 'Judge', icon: BookOpenCheck },
  { id: 'gym', label: 'Gym', icon: Dumbbell },
  { id: 'decks', label: 'Decks', icon: Library },
  { id: 'journal', label: 'Journal', icon: ScrollText }
]

export default function BottomNav({ activeScreen, onChange }) {
  const normalizedActive = activeScreen === 'doctor' ? 'decks' : activeScreen

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/88 px-2 pb-[max(env(safe-area-inset-bottom),0.45rem)] pt-2 backdrop-blur-2xl">
      <div className="mx-auto grid max-w-xl grid-cols-5 gap-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = normalizedActive === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={`flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[0.68rem] font-black transition active:scale-[0.98] ${
                active ? 'bg-gold/12 text-gold shadow-gold' : 'text-muted'
              }`}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
