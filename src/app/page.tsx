'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

const useCaseTabs = [
  {
    id: 'content-creators',
    label: 'Content Creators',
    hero: 'Stop trading time for followers.',
    sub: "You're creating great content but struggling to stay consistent, grow your audience, and monetise. Gramify handles everything — posting, engagement, DMs — so you can focus on creating.",
    stats: [
      { val: '+312%', label: 'Follower growth in 90 days' },
      { val: '15hrs', label: 'Saved per week on average' },
      { val: '4.2×', label: 'Higher engagement rate' },
    ],
    wins: [
      'Consistent posting schedule 7 days a week without lifting a finger',
      'AI captions written in your exact voice and style',
      'Automated engagement with your target audience',
      'DM funnels to convert followers into brand deal leads',
    ],
    features: [
      { icon: '✍️', title: 'AI caption writing', desc: 'Your voice, your style, every time.' },
      { icon: '📅', title: 'Auto-scheduling', desc: 'Posts go out at peak times automatically.' },
      { icon: '💬', title: 'Engagement automation', desc: 'Like, comment, follow on autopilot.' },
      { icon: '📊', title: 'Growth reports', desc: 'Weekly stats delivered to your inbox.' },
    ],
    slug: 'content-creators',
  },
  {
    id: 'ecommerce-brands',
    label: 'E-commerce',
    hero: 'Turn Instagram into a 24/7 sales channel.',
    sub: "Your products deserve to be seen. Gramify automates your Instagram presence — from daily posts to DM follow-ups — turning followers into customers while you sleep.",
    stats: [
      { val: '+220%', label: 'DM-to-purchase conversion' },
      { val: '$18k', label: 'Annual saving vs. hiring' },
      { val: '24/7', label: 'DM response coverage' },
    ],
    wins: [
      'Product posts published daily with AI-written captions',
      'Automated DM funnels that qualify and convert buyers',
      'Abandoned cart DM reminders that recover lost sales',
      'Competitor audience targeting to find your ideal customers',
    ],
    features: [
      { icon: '🛒', title: 'Product promotion', desc: 'Daily product posts on autopilot.' },
      { icon: '💬', title: 'DM sales funnels', desc: 'Turn every DM into a purchase opportunity.' },
      { icon: '🎯', title: 'Audience targeting', desc: 'Find and engage your ideal buyers.' },
      { icon: '📈', title: 'Revenue tracking', desc: 'See exactly what Instagram earns you.' },
    ],
    slug: 'ecommerce-brands',
  },
  {
    id: 'local-businesses',
    label: 'Local Businesses',
    hero: 'Show up online without being online.',
    sub: "Running a local business means you're always busy. Gramify keeps your Instagram active 24/7 — attracting local customers, answering enquiries, and driving bookings automatically.",
    stats: [
      { val: '12–15', label: 'New booking enquiries per week' },
      { val: '100%', label: 'DM response rate' },
      { val: '3×', label: 'More local discovery' },
    ],
    wins: [
      'Daily posts showcasing your business, offers, and community',
      'Instant automated replies to every DM and comment',
      'Local hashtag and geotag strategy handled automatically',
      'Story automation to keep followers engaged between posts',
    ],
    features: [
      { icon: '📍', title: 'Local targeting', desc: 'Reach customers in your area.' },
      { icon: '🗓️', title: 'Booking enquiries', desc: 'Turn DMs into appointments automatically.' },
      { icon: '⚡', title: 'Instant responses', desc: '24/7 DM and comment replies.' },
      { icon: '📸', title: 'Daily content', desc: 'Fresh posts every day, zero effort.' },
    ],
    slug: 'local-businesses',
  },
  {
    id: 'coaches-consultants',
    label: 'Coaches',
    hero: 'Instagram is your #1 lead source — treat it that way.',
    sub: "High-ticket coaches and consultants need a steady stream of qualified leads. Gramify turns your Instagram into an automated lead generation machine that pre-qualifies prospects before they ever reach your calendar.",
    stats: [
      { val: '3–4×', label: 'More discovery calls booked' },
      { val: '0hrs', label: 'Spent qualifying leads' },
      { val: '90%', label: 'Faster response to enquiries' },
    ],
    wins: [
      'Thought leadership content posted daily to establish authority',
      'DM funnels that pre-qualify leads before they book a call',
      'Automated welcome sequences for new followers',
      'Story CTAs that drive discovery call bookings on autopilot',
    ],
    features: [
      { icon: '🧠', title: 'Thought leadership', desc: 'Position yourself as the go-to expert.' },
      { icon: '🔍', title: 'Lead qualification', desc: 'Only speak to pre-qualified prospects.' },
      { icon: '📞', title: 'Call booking funnels', desc: 'DMs that convert to calendar bookings.' },
      { icon: '✉️', title: 'Nurture sequences', desc: 'Keep leads warm until they are ready.' },
    ],
    slug: 'coaches-consultants',
  },
  {
    id: 'hospitality-events',
    label: 'Hospitality',
    hero: 'Fill tables, rooms, and venues with Instagram.',
    sub: "Whether you run a restaurant, hotel, or event space — Instagram is where your customers discover you. Gramify keeps you front of mind with daily posts, instant DM replies, and automated booking enquiry flows.",
    stats: [
      { val: '+35%', label: 'Direct booking enquiries' },
      { val: 'Daily', label: 'Posting without your team' },
      { val: '5min', label: 'Average DM response time' },
    ],
    wins: [
      'Daily posts featuring specials, events, and atmosphere',
      'Instant DM replies to booking enquiries 24/7',
      'Story polls and countdowns to drive event attendance',
      'UGC detection and resharing to build social proof',
    ],
    features: [
      { icon: '🍽️', title: 'Event promotion', desc: 'Specials and events posted automatically.' },
      { icon: '🏨', title: 'Booking DMs', desc: 'Never miss a reservation enquiry.' },
      { icon: '📣', title: 'UGC resharing', desc: 'Showcase happy customer content.' },
      { icon: '🎉', title: 'Event countdowns', desc: 'Build hype with automated story content.' },
    ],
    slug: 'hospitality-events',
  },
  {
    id: 'marketing-agencies',
    label: 'Agencies',
    hero: 'Scale your agency without scaling your headcount.',
    sub: "Managing multiple client Instagram accounts is time-consuming and expensive. Gramify lets you deliver better results for more clients with the same team — boosting margins and client retention.",
    stats: [
      { val: '60%', label: 'Reduction in manual hours' },
      { val: '5×', label: 'More clients per team member' },
      { val: '+40%', label: 'Client retention rate' },
    ],
    wins: [
      'Manage multiple client accounts from one dashboard',
      'AI generates on-brand content for each client automatically',
      'White-label reporting delivered directly to clients',
      'DM automation that generates leads for your clients 24/7',
    ],
    features: [
      { icon: '🏢', title: 'Multi-account management', desc: 'All clients in one place.' },
      { icon: '🏷️', title: 'White-label reports', desc: 'Your branding, your reports.' },
      { icon: '⚙️', title: 'Bulk automation', desc: 'Scale actions across all accounts.' },
      { icon: '💼', title: 'Client dashboards', desc: 'Give clients live performance views.' },
    ],
    slug: 'marketing-agencies',
  },
]

const serviceCards = [
  {
    num: '01',
    title: 'Content Production & Publishing',
    desc: 'AI writes captions in your brand voice, researches the best hashtags, and publishes at the perfect time — every single day.',
    features: ['AI caption writing', 'Hashtag research', 'Content calendar & scheduling', 'Carousel & story templates'],
    slug: 'content-production',
  },
  {
    num: '02',
    title: 'Audience Growth & Engagement',
    desc: 'Proactively reach your ideal audience with smart targeting, automated engagement, and competitor audience strategies.',
    features: ['Auto-like target audience posts', 'Smart follow/unfollow', 'Story view automation', 'Competitor audience targeting'],
    slug: 'audience-growth',
  },
  {
    num: '03',
    title: 'DM & Lead Conversion',
    desc: 'Turn followers into paying customers 24/7 with automated DM funnels that qualify leads and drive purchases.',
    features: ['Keyword-triggered DM funnels', 'Welcome DM to new followers', 'Lead qualification sequences', 'Abandoned cart DM reminders'],
    slug: 'dm-lead-conversion',
  },
  {
    num: '04',
    title: 'Community Management',
    desc: "Keep your community warm and your brand reputation protected with AI-powered comment and DM management.",
    features: ['AI comment replies', 'Auto-responses to FAQ DMs', 'Re-engagement campaigns', 'Negative comment flagging'],
    slug: 'community-management',
  },
  {
    num: '05',
    title: 'Analytics & Reporting',
    desc: 'Understand exactly what\'s working with automated weekly reports, performance tracking, and actionable insights.',
    features: ['Weekly automated reports', 'Engagement rate monitoring', 'Best time to post analysis', 'Competitor benchmarking'],
    slug: 'analytics-reporting',
  },
]

export default function HomePage() {
  const [activeTab, setActiveTab] = useState(0)
  const [barWidths, setBarWidths] = useState([0, 0, 0])

  useEffect(() => {
    const timer = setTimeout(() => {
      setBarWidths([74, 89, 62])
    }, 400)
    return () => clearTimeout(timer)
  }, [])

  const activeUC = useCaseTabs[activeTab]

  return (
    <>
      {/* ── 1. HERO ── */}
      <section
        style={{
          minHeight: '100vh',
          padding: '160px 48px 120px',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          background: 'var(--bg)',
        }}
      >
        {/* Radial glow */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '800px',
          height: '600px',
          background: 'radial-gradient(ellipse at center, rgba(0,200,150,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          {/* Left */}
          <div>
            {/* Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '100px', padding: '8px 16px', marginBottom: '32px' }}>
              <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--green)' }} className="animate-pulse-dot" />
              <span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 400 }}>AI-powered Instagram automation</span>
            </div>

            <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(40px, 5vw, 62px)', lineHeight: 1.1, color: 'var(--text)', marginBottom: '24px' }}>
              Grow your sales &amp; engagement by{' '}
              <em style={{ fontStyle: 'normal', color: 'var(--green)' }}>300%</em>{' '}
              with AI
            </h1>

            <p style={{ fontSize: '17px', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '40px', maxWidth: '520px', fontWeight: 300 }}>
              Replace your social media manager or supercharge your own efforts with automation that works 24/7 — posting, engaging, converting, and reporting while you focus on your business.
            </p>

            <div style={{ display: 'flex', gap: '14px', marginBottom: '56px', flexWrap: 'wrap' }}>
              <Link href="/calculator" className="btn-green" style={{ fontSize: '15px', padding: '15px 32px' }}>
                Calculate my ROI →
              </Link>
              <Link href="/services" className="btn-ghost" style={{ fontSize: '15px', padding: '15px 32px' }}>
                See what we do
              </Link>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
              {[
                { val: '2,400+', label: 'Businesses automated' },
                { val: '$18k', label: 'Avg saved vs. hiring' },
                { val: '4.2×', label: 'Faster follower growth' },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '28px', color: 'var(--text)' }}>{s.val}</div>
                  <div style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '2px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — dashboard mockup */}
          <div style={{ position: 'relative', height: '500px' }}>
            {/* Top pill */}
            <div className="float-pill animate-float" style={{ top: '20px', right: '20px', color: 'var(--text)' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--green)' }} className="animate-pulse-dot" />
              <span>New follower gained · just now</span>
            </div>

            {/* Bottom pill */}
            <div className="float-pill animate-float-delayed" style={{ bottom: '80px', left: '0', color: 'var(--text)' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }} />
              <span>DM lead qualified · 2m ago</span>
            </div>

            {/* Dashboard card */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '340px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '24px',
              padding: '28px',
              boxShadow: '0 32px 80px rgba(0,0,0,0.3)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '15px', color: 'var(--text)' }}>Growth Dashboard</span>
                <span style={{ fontSize: '12px', color: 'var(--green)', background: 'rgba(0,200,150,0.1)', padding: '3px 10px', borderRadius: '100px' }}>Live</span>
              </div>

              {/* Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
                {[
                  { label: 'Engagement rate', pct: '+148%', width: barWidths[0], color: '#00c896' },
                  { label: 'Follower growth', pct: '+312%', width: barWidths[1], color: '#00c896' },
                  { label: 'DM conversions', pct: '+220%', width: barWidths[2], color: '#00c896' },
                ].map((bar, i) => (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '12px', color: 'var(--muted)' }}>{bar.label}</span>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--green)' }}>{bar.pct}</span>
                    </div>
                    <div style={{ height: '6px', background: 'var(--track)', borderRadius: '100px', overflow: 'hidden' }}>
                      <div className="hero-bar" style={{ width: `${bar.width}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Mini metrics */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {[
                  { val: '847 ↑', label: 'New followers this week' },
                  { val: '$6.2k ↑', label: 'Revenue attributed' },
                ].map((m) => (
                  <div key={m.label} style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '12px', padding: '12px 14px' }}>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '16px', color: 'var(--green)' }}>{m.val}</div>
                    <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '2px' }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. HOW IT WORKS PREVIEW ── */}
      <section style={{ background: 'var(--bg-alt)', padding: '100px 48px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>How it works</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(32px, 4vw, 48px)', color: 'var(--text)', marginBottom: '16px' }}>
              Set up once. Grow forever.
            </h2>
            <p style={{ fontSize: '17px', color: 'var(--muted)', maxWidth: '540px', margin: '0 auto', fontWeight: 300 }}>
              We configure everything for you in under 48 hours. After that, your Instagram runs on autopilot.
            </p>
          </div>

          {/* 4 steps */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '64px' }}>
            {[
              { icon: '🎯', num: '01', title: 'Tell us your goals', desc: 'Complete our onboarding questionnaire about your business, audience, and objectives.' },
              { icon: '⚡', num: '02', title: 'We configure your AI', desc: 'Our team sets up your content strategy, DM flows, engagement rules, and automation sequences.' },
              { icon: '🚀', num: '03', title: 'Your automation goes live', desc: 'Within 48 hours your account starts posting, engaging, and converting automatically.' },
              { icon: '📊', num: '04', title: 'Watch your results grow', desc: 'Receive weekly performance reports and watch your followers, engagement, and revenue climb.' },
            ].map((step, i) => (
              <div key={i} className="card" style={{ textAlign: 'center', padding: '32px 24px' }}>
                <div style={{ fontSize: '32px', marginBottom: '16px' }}>{step.icon}</div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '11px', fontWeight: 700, color: 'var(--green)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>{step.num}</div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '17px', color: 'var(--text)', marginBottom: '10px' }}>{step.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6, fontWeight: 300 }}>{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Video placeholder */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '24px', overflow: 'hidden', marginBottom: '40px', aspectRatio: '16/7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '72px', height: '72px', borderRadius: '50%',
                background: 'rgba(0,200,150,0.15)', border: '1px solid rgba(0,200,150,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 16px', cursor: 'pointer',
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--green)">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '14px' }}>Watch how Gramify works in 2 minutes</p>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link href="/how-it-works" className="btn-ghost">
              Learn more →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 3. USE CASES PREVIEW ── */}
      <section style={{ background: 'var(--bg)', padding: '100px 48px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '48px' }}>
            <div className="section-label">Use cases</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(32px, 4vw, 48px)', color: 'var(--text)' }}>
              Built for your kind of business.
            </h2>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '40px' }}>
            {useCaseTabs.map((tab, i) => (
              <button
                key={tab.id}
                className={`uc-tab${activeTab === i ? ' active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Panel */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }}>
            {/* Left */}
            <div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(24px, 3vw, 36px)', color: 'var(--text)', marginBottom: '16px' }}>
                {activeUC.hero}
              </h3>
              <p style={{ fontSize: '16px', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '32px', fontWeight: 300 }}>{activeUC.sub}</p>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                {activeUC.wins.map((w, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '15px', color: 'var(--faint)' }}>
                    <span style={{ color: 'var(--green)', marginTop: '1px', flexShrink: 0 }}>→</span>
                    {w}
                  </li>
                ))}
              </ul>

              <Link href={`/use-cases/${activeUC.slug}`} className="btn-green">
                Learn more →
              </Link>
            </div>

            {/* Right */}
            <div>
              {/* Stats row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
                {activeUC.stats.map((s, i) => (
                  <div key={i} className="stat-box" style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '24px', color: 'var(--green)' }}>{s.val}</div>
                    <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px', lineHeight: 1.4 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Feature cards */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {activeUC.features.map((f, i) => (
                  <div key={i} className="feat-card">
                    <div style={{ fontSize: '24px', marginBottom: '10px' }}>{f.icon}</div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '14px', color: 'var(--text)', marginBottom: '4px' }}>{f.title}</div>
                    <div style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 300 }}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SERVICES PREVIEW ── */}
      <section style={{ background: 'var(--bg-alt)', padding: '100px 48px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '48px' }}>
            <div className="section-label">Our services</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(32px, 4vw, 48px)', color: 'var(--text)' }}>
              Everything your Instagram needs.
            </h2>
          </div>

          {/* Service cards grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '64px' }}>
            {serviceCards.slice(0, 3).map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ height: '100%' }}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '12px', fontWeight: 700, color: 'var(--green)', letterSpacing: '0.1em', marginBottom: '12px' }}>{s.num}</div>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '18px', color: 'var(--text)', marginBottom: '10px' }}>{s.title}</h3>
                  <p style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '20px', lineHeight: 1.6, fontWeight: 300 }}>{s.desc}</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {s.features.map((f) => (
                      <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--muted)' }}>
                        <span style={{ color: 'var(--green)', fontSize: '10px' }}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
            {serviceCards.slice(3).map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ height: '100%' }}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '12px', fontWeight: 700, color: 'var(--green)', letterSpacing: '0.1em', marginBottom: '12px' }}>{s.num}</div>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '18px', color: 'var(--text)', marginBottom: '10px' }}>{s.title}</h3>
                  <p style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '20px', lineHeight: 1.6, fontWeight: 300 }}>{s.desc}</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {s.features.map((f) => (
                      <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--muted)' }}>
                        <span style={{ color: 'var(--green)', fontSize: '10px' }}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
          </div>

          {/* Feature highlights */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            {[
              {
                title: 'DM automation that converts',
                desc: "Every new follower, every comment, every story reaction — automatically turned into a conversation that leads to a sale. Our DM funnels work 24/7 so you never miss a lead.",
                tag: 'DM & Lead Conversion',
                slug: 'dm-lead-conversion',
              },
              {
                title: 'Content that sounds like you',
                desc: "Our AI learns your brand voice from your existing content. Every caption, every story, every hashtag set — written exactly how you would write it, posted at the perfect time.",
                tag: 'Content Production',
                slug: 'content-production',
              },
            ].map((h) => (
              <div key={h.slug} style={{ background: 'var(--pfeat)', border: '1px solid var(--border)', borderRadius: '20px', padding: '36px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '0.08em', background: 'rgba(0,200,150,0.1)', padding: '4px 12px', borderRadius: '100px', alignSelf: 'flex-start' }}>
                  {h.tag}
                </div>
                <div style={{ background: 'var(--img-b)', borderRadius: '12px', height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '40px' }}>{h.slug === 'dm-lead-conversion' ? '💬' : '✍️'}</span>
                </div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '20px', color: 'var(--text)' }}>{h.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.7, fontWeight: 300 }}>{h.desc}</p>
                <Link href={`/services/${h.slug}`} style={{ color: 'var(--green)', fontSize: '14px', fontWeight: 500 }}>
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. SOCIAL PROOF ── */}
      <section style={{ background: 'var(--bg)', padding: '100px 48px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Results</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(32px, 4vw, 48px)', color: 'var(--text)' }}>
              Real numbers. Real businesses.
            </h2>
          </div>

          {/* Stats row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '64px' }}>
            {[
              { val: '+312%', label: 'Average follower growth in 90 days' },
              { val: '$18k', label: 'Average annual saving vs. hiring' },
              { val: '+220%', label: 'DM-to-sale conversion increase' },
              { val: '24/7', label: 'Coverage — never miss a lead' },
            ].map((s) => (
              <div key={s.label} className="stat-box" style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '36px', color: 'var(--green)', marginBottom: '8px' }}>{s.val}</div>
                <div style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.5 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {[
              {
                quote: "I went from 8k to 47k followers in 4 months without changing my content strategy. Gramify handles all the engagement and DMs — I just focus on creating.",
                name: 'Sophie Clarke',
                role: 'Lifestyle influencer & content creator',
                avatar: 'SC',
                result: '+487% growth',
              },
              {
                quote: "We were spending $4,500/month on a social media manager. Now we pay $299 and get better results. The DM automation alone has recovered thousands in abandoned carts.",
                name: 'Marcus Klein',
                role: 'Founder, e-commerce brand',
                avatar: 'MK',
                result: '$51k saved annually',
              },
              {
                quote: "My salon is fully booked 3 weeks in advance now. Gramify posts for us every day, replies to DMs about appointments, and we get 15-20 new enquiries every week.",
                name: 'Aisha Lowe',
                role: 'Owner, Aisha Lowe Hair Studio',
                avatar: 'AL',
                result: '3 weeks booked ahead',
              },
            ].map((t) => (
              <div key={t.name} className="testi-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(0,200,150,0.15)', border: '1px solid rgba(0,200,150,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '14px', color: 'var(--green)' }}>
                      {t.avatar}
                    </div>
                    <div>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '15px', color: 'var(--text)' }}>{t.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{t.role}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--green)', background: 'rgba(0,200,150,0.1)', padding: '4px 10px', borderRadius: '100px', whiteSpace: 'nowrap' }}>
                    {t.result}
                  </div>
                </div>
                <p style={{ fontSize: '15px', color: 'var(--testi)', lineHeight: 1.7, fontWeight: 300, fontStyle: 'italic' }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                {/* Stars */}
                <div style={{ display: 'flex', gap: '2px', marginTop: '16px' }}>
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. PRICING PREVIEW ── */}
      <section style={{ background: 'var(--bg-alt)', padding: '100px 48px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Pricing</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(32px, 4vw, 48px)', color: 'var(--text)', marginBottom: '16px' }}>
              Simple, transparent pricing.
            </h2>
            <p style={{ fontSize: '17px', color: 'var(--muted)', fontWeight: 300 }}>No setup fees. No contracts. Cancel anytime.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '40px' }}>
            {[
              {
                name: 'Starter',
                price: '$99',
                period: '/mo',
                desc: 'Perfect for solo creators and small businesses just getting started.',
                features: ['AI content writing & publishing', 'Hashtag research & optimisation', '3 posts per week', 'Basic engagement automation', 'Monthly performance report', '1 Instagram account'],
                featured: false,
                badge: null,
              },
              {
                name: 'Growth',
                price: '$299',
                period: '/mo',
                desc: 'The complete Instagram growth engine for serious businesses.',
                features: ['Everything in Starter', 'Daily posting (7×/week)', 'DM automation & lead funnels', 'Advanced audience targeting', 'Weekly reports + insights', 'Story & reel automation', 'Priority support', '2 Instagram accounts'],
                featured: true,
                badge: 'Most popular',
              },
              {
                name: 'Pro',
                price: '$599',
                period: '/mo',
                desc: 'For agencies and high-volume businesses that need maximum power.',
                features: ['Everything in Growth', 'Up to 5 Instagram accounts', 'White-label reporting', 'Custom DM flow design', 'Dedicated account manager', 'Competitor benchmarking', 'API access', 'SLA guarantee'],
                featured: false,
                badge: null,
              },
            ].map((plan) => (
              <div key={plan.name} className={`pricing-card${plan.featured ? ' featured' : ''}`}>
                {plan.badge && (
                  <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '0.1em', background: 'rgba(0,200,150,0.15)', padding: '4px 12px', borderRadius: '100px', alignSelf: 'flex-start' }}>
                    {plan.badge}
                  </div>
                )}
                <div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '20px', color: 'var(--text)', marginBottom: '4px' }}>{plan.name}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '10px' }}>
                    <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '42px', color: 'var(--text)' }}>{plan.price}</span>
                    <span style={{ fontSize: '15px', color: 'var(--muted)' }}>{plan.period}</span>
                  </div>
                  <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.5, fontWeight: 300 }}>{plan.desc}</p>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                  {plan.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: 'var(--faint)' }}>
                      <span style={{ color: 'var(--green)', flexShrink: 0, marginTop: '1px' }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link href="/calculator" className={plan.featured ? 'btn-green' : 'btn-ghost'} style={{ textAlign: 'center', justifyContent: 'center' }}>
                  Get started
                </Link>
              </div>
            ))}
          </div>

          {/* Custom enquiry bar */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '28px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '17px', color: 'var(--text)', marginBottom: '4px' }}>Need a custom solution?</div>
              <p style={{ fontSize: '14px', color: 'var(--muted)', fontWeight: 300 }}>Agencies, enterprise, or unique requirements — let&apos;s talk.</p>
            </div>
            <Link href="/contact" className="btn-ghost">
              Contact us →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 7. CTA ── */}
      <section style={{ background: 'var(--bg)', padding: '120px 48px' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(32px, 4vw, 52px)', color: 'var(--text)', marginBottom: '20px', lineHeight: 1.1 }}>
            Find out what you&apos;re leaving on the table.
          </h2>
          <p style={{ fontSize: '17px', color: 'var(--muted)', marginBottom: '40px', fontWeight: 300 }}>
            Answer 4 quick questions and see your projected ROI with Gramify.
          </p>
          <Link href="/calculator" className="btn-green" style={{ fontSize: '16px', padding: '18px 40px' }}>
            Calculate my ROI →
          </Link>
        </div>
      </section>
    </>
  )
}
