import { Link } from 'react-router-dom'

export function NoMatchPage() {
  return (
    <div className="section-card section-card--hero">
      <span className="lightbox-kicker">404</span>
      <h2>That route drifted off-screen.</h2>
      <p className="section-card__note">Return to the discovery feed and keep browsing the curated media stack.</p>
      <Link to="/" className="cta-button">
        Back home
      </Link>
    </div>
  )
}
