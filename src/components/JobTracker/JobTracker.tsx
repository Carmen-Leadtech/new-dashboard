import { useApplicationStore, type Application, type ApplicationStatus } from '../../store/useApplicationStore'
import './JobTracker.css'

// ─── Status config ────────────────────────────────────────
const STATUS_CONFIG: Record<ApplicationStatus, { label: string; bg: string; text: string }> = {
  Applied:   { label: 'Applied',   bg: '#fef9c3', text: '#854d0e' },
  Interview: { label: 'Interview', bg: '#dbeafe', text: '#1d4ed8' },
  Offer:     { label: 'Offer',     bg: '#dcfce7', text: '#166534' },
  Rejected:  { label: 'Rejected',  bg: '#fee2e2', text: '#991b1b' },
}

function DocBadge({ label, done }: { label: string; done: boolean }) {
  return (
    <span
      className="tracker__doc-badge"
      style={{
        color: done ? 'var(--color-success-text)' : 'var(--color-warning-text)',
        background: done ? 'var(--color-success-light)' : 'var(--color-warning-light)',
      }}
    >
      {done ? '✓' : '⏳'} {label}
    </span>
  )
}

function ApplicationCard({ app, index }: { app: Application; index: number }) {
  const status = STATUS_CONFIG[app.status]
  const matchColor =
    app.matchPercent >= 85
      ? 'var(--color-success)'
      : app.matchPercent >= 70
      ? 'var(--color-accent)'
      : 'var(--color-warning)'

  return (
    <article
      className="tracker__card fade-in-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="tracker__card-top">
        <div className="tracker__logo" style={{ background: app.logoColor }}>
          {app.logoInitial}
        </div>
        <span
          className="tracker__status-badge"
          style={{ background: status.bg, color: status.text }}
        >
          {status.label}
        </span>
      </div>

      <p className="tracker__role">{app.role}</p>
      <p className="tracker__company">{app.company}</p>

      <div className="tracker__match-row">
        <span className="tracker__match-label">Match</span>
        <span className="tracker__match-val" style={{ color: matchColor }}>
          {app.matchPercent}%
        </span>
      </div>

      <div className="tracker__progress-bar">
        <div
          className="tracker__progress-fill"
          style={{ width: `${app.progressPercent}%`, background: matchColor }}
        />
      </div>

      <div className="tracker__docs">
        <DocBadge label="CV" done={app.documents.cv} />
        <DocBadge label="Cover Letter" done={app.documents.coverLetter} />
        {app.documents.prepGuide && <DocBadge label="Prep Guide" done />}
      </div>
    </article>
  )
}

function EmptyState() {
  return (
    <div className="tracker__empty fade-in-up">
      <span className="tracker__empty-icon">🚀</span>
      <p className="tracker__empty-title">Your pipeline is waiting to be filled</p>
      <p className="tracker__empty-sub">
        Paste a job description above and your first application card will appear here automatically.
      </p>
    </div>
  )
}

export default function JobTracker() {
  const applications = useApplicationStore((s) => s.applications)
  const activeCount = applications.filter(
    (a) => a.status !== 'Rejected'
  ).length

  return (
    <section className="tracker">
      <div className="tracker__header">
        <h2 className="tracker__title">Your Pipeline</h2>
        {applications.length > 0 && (
          <span className="tracker__count-badge">{activeCount} active</span>
        )}
      </div>

      {applications.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="tracker__grid">
          {applications.map((app, i) => (
            <ApplicationCard key={app.id} app={app} index={i} />
          ))}
        </div>
      )}
    </section>
  )
}
