import './Sidebar.css'

interface NavItem {
  icon: string
  label: string
  active?: boolean
}

const NAV_ITEMS: NavItem[] = [
  { icon: '📄', label: 'My CVs', active: false },
  { icon: '💼', label: 'Applications', active: true },
  { icon: '🎯', label: 'Interview Prep', active: false },
]

const SPACES = [
  { label: 'Professional', color: 'var(--color-accent)' },
  { label: 'Personal', color: 'var(--color-purple-soft)' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__top">
        {/* Logo */}
        <div className="sidebar__logo">
          <div className="sidebar__logo-mark">C</div>
          <span className="sidebar__logo-text">CareerOS</span>
        </div>

        {/* Nav */}
        <p className="sidebar__section-label">WORKSPACE</p>
        <nav className="sidebar__nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              className={`sidebar__nav-item ${item.active ? 'sidebar__nav-item--active' : ''}`}
            >
              <span className="sidebar__nav-icon">{item.icon}</span>
              <span className="sidebar__nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Spaces */}
        <p className="sidebar__section-label" style={{ marginTop: 20 }}>SPACES</p>
        <div className="sidebar__spaces">
          {SPACES.map((space) => (
            <button key={space.label} className="sidebar__space-item">
              <span
                className="sidebar__space-dot"
                style={{ background: space.color }}
              />
              <span className="sidebar__space-label">{space.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Trial widget */}
      <div className="sidebar__trial">
        <div className="sidebar__trial-header">
          <span className="sidebar__trial-title">Free Trial</span>
          <span className="sidebar__trial-days">7 days left</span>
        </div>
        <p className="sidebar__trial-desc">
          Upgrade to unlock AI coach &amp; unlimited exports
        </p>
        <div className="sidebar__trial-bar">
          <div className="sidebar__trial-bar-fill" style={{ width: '60%' }} />
        </div>
        <button className="sidebar__upgrade-btn">Upgrade Plan</button>
      </div>
    </aside>
  )
}
