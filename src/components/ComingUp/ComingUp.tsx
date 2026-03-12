import { useApplicationStore, type Interview } from '../../store/useApplicationStore'
import './ComingUp.css'

function InterviewCard({ interview, index }: { interview: Interview; index: number }) {
  const typeIcon = {
    video: '📹',
    phone: '📞',
    'in-person': '🏢',
  }[interview.type]

  const typeLabel = {
    video: 'Google Meet · Link ready',
    phone: 'Phone call',
    'in-person': 'On site',
  }[interview.type]

  return (
    <div
      className={`coming-up__card ${interview.isToday ? 'coming-up__card--today' : ''} fade-in-up`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="coming-up__card-top">
        <span className={`coming-up__badge ${interview.isToday ? 'coming-up__badge--today' : ''}`}>
          {interview.dateLabel} · {interview.time}
        </span>
        <button className={`coming-up__prep-btn ${interview.isToday ? 'coming-up__prep-btn--primary' : ''}`}>
          Prep now →
        </button>
      </div>

      <p className="coming-up__role">{interview.role}</p>
      <p className="coming-up__company">{interview.company} · {interview.round}</p>

      <div className="coming-up__footer">
        <span className="coming-up__type-icon">{typeIcon}</span>
        <span className="coming-up__type-label">{typeLabel}</span>
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="coming-up__empty fade-in-up">
      <span className="coming-up__empty-icon">🗓️</span>
      <p className="coming-up__empty-title">No interviews scheduled yet</p>
      <p className="coming-up__empty-sub">
        Land your first interview — paste a job description below and let your AI coach build the kit.
      </p>
    </div>
  )
}

export default function ComingUp() {
  const interviews = useApplicationStore((s) => s.upcomingInterviews)

  return (
    <section className="coming-up">
      <div className="coming-up__header">
        <h2 className="coming-up__title">Coming up</h2>
        <span className="coming-up__sub">Today &amp; tomorrow</span>
      </div>

      {interviews.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="coming-up__grid">
          {interviews.map((iv, i) => (
            <InterviewCard key={iv.id} interview={iv} index={i} />
          ))}
        </div>
      )}
    </section>
  )
}
