import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { Sparkles, Video, Grid2x2, PlaySquare, Activity } from 'lucide-react'

export interface AppShellProps {
  title: string
  subtitle: string
  activity: {
    viewed: number
    downloaded: number
    recentLabel?: string
  }
  children: ReactNode
  searchValue: string
  onSearchChange: (value: string) => void
}

const navItems = [
  { to: '/', label: 'Discover', icon: Grid2x2 },
  { to: '/videos', label: 'Videos', icon: Video },
  { to: '/reels', label: 'Reels', icon: PlaySquare },
]

export function AppShell({
  title,
  subtitle,
  activity,
  children,
  searchValue,
  onSearchChange,
}: AppShellProps) {
  return (
    <div className="app-shell">
      <header className="hero-shell">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={14} />
            Headless media SDK showcase
          </div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>

        <aside className="hero-panel">
          <div className="hero-panel__row">
            <span className="hero-panel__label">
              <Activity size={14} />
              Activity
            </span>
            <span className="hero-panel__value">{activity.recentLabel ?? 'Live feed'}</span>
          </div>
          <div className="hero-panel__metrics">
            <div>
              <strong>{activity.viewed}</strong>
              <span>views tracked</span>
            </div>
            <div>
              <strong>{activity.downloaded}</strong>
              <span>downloads tracked</span>
            </div>
          </div>
        </aside>
      </header>

      <div className="search-shell">
        <div className="search-input">
          <input
            type="search"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search moods, scenes, creators..."
            aria-label="Search media"
          />
        </div>
        <nav className="nav-pills" aria-label="Media sections">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end className={({ isActive }) => `nav-pill${isActive ? ' is-active' : ''}`}>
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <main className="content-shell">{children}</main>
    </div>
  )
}
