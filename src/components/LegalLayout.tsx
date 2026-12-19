import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { Logo } from './Logo'
import '../styles/legal.css'

type LegalLayoutProps = {
  title: string
  children: ReactNode
}

export function LegalLayout({ title, children }: LegalLayoutProps) {
  useDocumentTitle(title)

  return (
    <div className="legal-page">
      <header className="legal-header">
        <div className="legal-header-inner">
          <Link to="/" className="legal-logo-link">
            <Logo alt="Black'N'Round, Reimagining Tyre Retailing" className="legal-logo" />
          </Link>
          <Link to="/" className="legal-back">
            Back to Black'N'Round
          </Link>
        </div>
      </header>
      <main className="legal-main">{children}</main>
      <footer className="legal-footer">
        <div className="legal-footer-inner">
          <span>
            A product of <b>Bayes Compass</b>, a Decision Science company
          </span>
          <nav className="legal-footer-links" aria-label="Legal">
            <Link to="/">Home</Link>
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/terms-of-service">Terms</Link>
            <Link to="/data-deletion">Data deletion</Link>
            <a href="mailto:contact@bayescompass.com">contact@bayescompass.com</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
