import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-footer)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <style>{`
        .footer-link { color: #555; font-size: 14px; text-decoration: none; transition: color 0.2s; }
        .footer-link:hover { color: #aaa; }
        .footer-social { width: 36px; height: 36px; border-radius: 10px; background: rgba(255,255,255,0.06); display: flex; align-items: center; justify-content: center; color: #666; transition: background 0.2s; text-decoration: none; }
        .footer-social:hover { background: rgba(255,255,255,0.12); }
      `}</style>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '72px 48px 48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '48px', marginBottom: '56px' }}>
          {/* Col 1 */}
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '22px', color: '#fafaf8', letterSpacing: '-0.02em', marginBottom: '16px' }}>
              gram<span style={{ color: '#00c896' }}>ify</span>
            </div>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: 1.7, maxWidth: '280px', fontWeight: 300 }}>
              AI-powered Instagram automation for businesses that want to grow without the grind.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <a href="#" className="footer-social">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              <a href="#" className="footer-social">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '13px', color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '20px' }}>Services</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Content & publishing', slug: 'content-production' },
                { label: 'Audience growth', slug: 'audience-growth' },
                { label: 'DM & leads', slug: 'dm-lead-conversion' },
                { label: 'Community management', slug: 'community-management' },
                { label: 'Analytics', slug: 'analytics-reporting' },
              ].map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="footer-link">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h4 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '13px', color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '20px' }}>Company</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'How it works', href: '/how-it-works' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Calculator', href: '/calculator' },
                { label: 'Contact', href: '/contact' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Legal */}
          <div>
            <h4 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '13px', color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '20px' }}>Legal</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Privacy policy', 'Terms of service', 'Instagram compliance'].map((item) => (
                <li key={item}>
                  <span style={{ color: '#555', fontSize: '14px', cursor: 'default' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ color: '#444', fontSize: '13px' }}>© 2026 Gramify. All rights reserved.</span>
          <span style={{ color: '#444', fontSize: '13px' }}>Made for Instagram businesses that mean business.</span>
        </div>
      </div>
    </footer>
  )
}
