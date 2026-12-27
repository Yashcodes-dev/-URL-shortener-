import { useState } from 'react'
import { NavLink } from 'react-router'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/contact', label: 'Contact', end: false },
] as const

const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
    isActive
      ? 'bg-slate-100 text-slate-900'
      : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900'
  }`

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <NavLink
          to="/"
          end
          onClick={closeMenu}
          className="flex items-center gap-2.5 text-slate-900 transition-opacity duration-150 hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white shadow-xs">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          </span>
          <span className="text-base font-semibold tracking-tight">ShortLink</span>
        </NavLink>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={navLinkClasses}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <NavLink to="/login" className={navLinkClasses}>
            Login
          </NavLink>
          <NavLink
            to="/signup"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors duration-150 hover:bg-slate-800"
          >
            Sign Up
          </NavLink>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 md:hidden"
        >
          {isMenuOpen ? (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={closeMenu}
                className={navLinkClasses}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="mt-3 flex flex-col gap-2 border-t border-slate-200/80 pt-3">
            <NavLink
              to="/login"
              onClick={closeMenu}
              className="rounded-lg border border-slate-200 px-3.5 py-2 text-center text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50"
            >
              Login
            </NavLink>
            <NavLink
              to="/signup"
              onClick={closeMenu}
              className="rounded-lg bg-slate-900 px-3.5 py-2 text-center text-sm font-medium text-white shadow-xs transition-colors duration-150 hover:bg-slate-800"
            >
              Sign Up
            </NavLink>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
