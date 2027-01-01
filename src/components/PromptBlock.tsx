import { promptMain } from '../data/catalog'
import type { Question } from '../types'

export function PromptBlock({ question }: { question: Question }) {
  return (
    <>
      <p>{promptMain(question)}</p>
      {question.bonus && (
        <aside className="q-card">
          <div className="kicker">Bonus</div>
          <p>{question.bonus}</p>
        </aside>
      )}
    </>
  )
}
