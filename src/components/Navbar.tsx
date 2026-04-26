'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from './ThemeProvider'

const useCases = [
  { label: 'Content Creators', slug: 'content-creators' },
  { label: 'E-commerce Brands', slug: 'ecommerce-brands' },
  { label: 'Local Businesses', slug: 'local-businesses' },
  { label: 'Coaches & Consultants', slug: 'coaches-consultants' },
  { label: 'Hospitality & Events', slug: 'hospitality-events' },
  { label: 'Marketing Agencies', slug: 'marketing-agencies' },
]

const services = [
  { label: 'Content Production', slug: 'content-production' },
  { label: 'Audience Growth', slug: 'audience-growth' },
  { label: 'DM & Lead Conversion', slug: 'dm-lead-conversion' },
  { label: 'Community Management', slug: 'community-management' },
  { label: 'Analytics & Reporting', slug: 'analytics-reporting' },
]

export default function Navbar() {
  const { theme, toggle } = useTheme()
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path || pathname.startsWith(path + '/')

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '68px',
        background: 'var(--nav-bg)',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        padding: '0 48px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Logo */}
        <Link href="/" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '22px', color: 'var(--text)', textDecoration: 'none', letterSpacing: '-0.02em' }}>
          gram<span style={{ color: 'var(--green)' }}>ify</span>
        </Link>

        {/* Center nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {/* Use cases dropdown */}
          <div className="nav-item" style={{ position: 'relative' }}>
            <button
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px 14px',
                borderRadius: '100px',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '14px',
                fontWeight: 400,
                color: isActive('/use-cases') ? 'var(--green)' : 'var(--muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'color 0.2s',
              }}
            >
              Use cases
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className="nav-dropdown">
              {useCases.map((uc) => (
                <Link key={uc.slug} href={`/use-cases/${uc.slug}`}>
                  {uc.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services dropdown */}
          <div className="nav-item" style={{ position: 'relative' }}>
            <button
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px 14px',
                borderRadius: '100px',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '14px',
                fontWeight: 400,
                color: isActive('/services') ? 'var(--green)' : 'var(--muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'color 0.2s',
              }}
            >
              Services
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className="nav-dropdown">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`}>
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/how-it-works"
            style={{
              padding: '8px 14px',
              borderRadius: '100px',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '14px',
              fontWeight: 400,
              color: isActive('/how-it-works') ? 'var(--green)' : 'var(--muted)',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
          >
            How it works
          </Link>

          <Link
            href="/pricing"
            style={{
              padding: '8px 14px',
              borderRadius: '100px',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '14px',
              fontWeight: 400,
              color: isActive('/pricing') ? 'var(--green)' : 'var(--muted)',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
          >
            Pricing
          </Link>
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Theme toggle pill */}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '100px',
              padding: '6px 12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '12px',
              color: 'var(--muted)',
            }}
          >
            <span style={{ fontSize: '13px' }}>{theme === 'dark' ? '🌙' : '☀️'}</span>
            {/* Toggle track */}
            <div style={{
              width: '32px',
              height: '18px',
              borderRadius: '100px',
              background: theme === 'light' ? 'var(--green)' : 'var(--border)',
              position: 'relative',
              transition: 'background 0.25s',
            }}>
              <div style={{
                position: 'absolute',
                top: '3px',
                left: '3px',
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: '#fff',
                transition: 'transform 0.25s',
                transform: theme === 'light' ? 'translateX(14px)' : 'translateX(0)',
              }} />
            </div>
          </button>

          <Link href="/contact" className="btn-gray" style={{ fontSize: '13px', padding: '10px 18px' }}>
            Contact us
          </Link>

          <Link href="/calculator" className="btn-green" style={{ fontSize: '13px', padding: '10px 20px' }}>
            Get started
          </Link>
        </div>
      </div>
    </nav>
  )
}
