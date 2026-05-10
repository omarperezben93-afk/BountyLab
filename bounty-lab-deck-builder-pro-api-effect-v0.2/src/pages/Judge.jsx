import { useMemo, useState } from 'react'
import { Search, Sparkles } from 'lucide-react'
import { Card, Chip, EmptyState, StatPill } from '../components/Primitives.jsx'
import { ruleCategories, rulesDatabase } from '../data/mockData.js'

export default function Judge({ recentQuestions, onQuestionOpened }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedId, setSelectedId] = useState(rulesDatabase[0].id)

  const filteredRules = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return rulesDatabase.filter((rule) => {
      const categoryMatch = category === 'All' || rule.category === category
      const searchText = [
        rule.question,
        rule.shortAnswer,
        rule.category,
        rule.difficulty,
        ...rule.alternateWordings
      ]
        .join(' ')
        .toLowerCase()

      return categoryMatch && (!normalizedQuery || searchText.includes(normalizedQuery))
    })
  }, [category, query])

  const selectedRule = rulesDatabase.find((rule) => rule.id === selectedId) || filteredRules[0]

  function openRule(ruleId) {
    setSelectedId(ruleId)
    const rule = rulesDatabase.find((item) => item.id === ruleId)
    if (rule) onQuestionOpened(rule.question)
  }

  return (
    <div className="space-y-5">
      <Card elevated>
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-ink/70 px-4 py-3">
          <Search className="h-5 w-5 text-cyan" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ask a rule question..."
            className="min-w-0 flex-1 bg-transparent text-base font-semibold text-paper outline-none placeholder:text-muted"
          />
        </div>

        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
          {ruleCategories.map((item) => (
            <Chip key={item} active={category === item} onClick={() => setCategory(item)}>
              {item}
            </Chip>
          ))}
        </div>
      </Card>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-black text-paper">Suggested beginner questions</h2>
          <p className="text-xs font-bold text-muted">{filteredRules.length} found</p>
        </div>

        {filteredRules.length ? (
          <div className="grid gap-2">
            {filteredRules.slice(0, 7).map((rule) => (
              <button
                key={rule.id}
                type="button"
                onClick={() => openRule(rule.id)}
                className={`rounded-2xl border p-3 text-left transition active:scale-[0.99] ${
                  selectedRule?.id === rule.id
                    ? 'border-gold/40 bg-gold/10'
                    : 'border-white/10 bg-surface/72 active:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-black text-paper">{rule.question}</p>
                  <span className="rounded-full border border-cyan/20 bg-cyan/10 px-2 py-1 text-[0.64rem] font-black text-cyan">
                    {rule.category}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted">{rule.shortAnswer}</p>
              </button>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No exact match yet"
            body="Prototype mode uses a starter rules database. Try simpler wording like “Rush” or “counter Leader”."
          />
        )}
      </section>

      {selectedRule ? <AnswerCard rule={selectedRule} onOpenRelated={openRule} /> : null}

      <Card>
        <h3 className="text-base font-black text-paper">Recent questions</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {recentQuestions.length ? (
            recentQuestions.slice(0, 5).map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-muted">
                {item}
              </span>
            ))
          ) : (
            <p className="text-sm text-muted">No questions asked yet. The Judge is bored. Dangerous.</p>
          )}
        </div>
      </Card>
    </div>
  )
}

function AnswerCard({ rule, onOpenRelated }) {
  const relatedRules = rule.relatedQuestionIds
    .map((id) => rulesDatabase.find((item) => item.id === id))
    .filter(Boolean)

  return (
    <Card className="border-gold/20 bg-gradient-to-br from-elevated via-surface to-ink" elevated>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-xs font-black text-gold">
            <Sparkles className="h-3.5 w-3.5" />
            Judge answer
          </div>
          <h2 className="mt-3 text-xl font-black leading-tight text-paper">{rule.question}</h2>
        </div>
        <StatPill label="Confidence" value={rule.confidence} tone={rule.confidence === 'High' ? 'success' : 'warning'} />
      </div>

      <AnswerSection title="Short Answer" tone="gold">
        {rule.shortAnswer}
      </AnswerSection>
      <AnswerSection title="Beginner Explanation">{rule.beginnerExplanation}</AnswerSection>
      <AnswerSection title="Detailed Explanation">{rule.detailedExplanation}</AnswerSection>
      <AnswerSection title="Example">{rule.example}</AnswerSection>
      <AnswerSection title="Common Mistake" tone="danger">
        {rule.commonMistake}
      </AnswerSection>

      <div className="mt-4">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-muted">Related questions</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {relatedRules.map((relatedRule) => (
            <button
              key={relatedRule.id}
              type="button"
              onClick={() => onOpenRelated(relatedRule.id)}
              className="rounded-full border border-cyan/20 bg-cyan/10 px-3 py-2 text-xs font-bold text-cyan"
            >
              {relatedRule.question}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs leading-5 text-muted">{rule.sourceNote}</p>
    </Card>
  )
}

function AnswerSection({ title, children, tone = 'cyan' }) {
  const tones = {
    cyan: 'text-cyan',
    gold: 'text-gold',
    danger: 'text-danger'
  }

  return (
    <div className="mt-4 rounded-2xl border border-white/10 bg-ink/45 p-4">
      <p className={`text-xs font-black uppercase tracking-[0.18em] ${tones[tone]}`}>{title}</p>
      <p className="mt-2 text-sm leading-6 text-paper">{children}</p>
    </div>
  )
}
