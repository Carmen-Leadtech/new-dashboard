import Sidebar from './components/Sidebar/Sidebar'
import ComingUp from './components/ComingUp/ComingUp'
import ApplicationInput from './components/ApplicationInput/ApplicationInput'
import JobTracker from './components/JobTracker/JobTracker'
import './App.css'

export default function App() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="layout__main">
        {/* Topbar */}
        <header className="topbar">
          <div className="topbar__left">
            <span className="topbar__greeting">Good morning, Sofia</span>
            <span className="topbar__sep">·</span>
            <span className="topbar__sub">Your pipeline is looking strong</span>
          </div>
          <div className="topbar__right">
            <button className="topbar__notif" aria-label="Notifications">
              🔔
            </button>
            <div className="topbar__avatar" aria-label="Profile">S</div>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="content">
          <ComingUp />
          <ApplicationInput />
          <JobTracker />
        </main>
      </div>
    </div>
  )
}
