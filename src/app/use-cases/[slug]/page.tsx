import Link from 'next/link'
import { notFound } from 'next/navigation'

export const dynamic = 'force-static'

const useCases: Record<string, {
  title: string
  hero: string
  sub: string
  stats: { val: string; label: string }[]
  wins: string[]
  features: { icon: string; title: string; desc: string }[]
  ctaText: string
}> = {
  'content-creators': {
    title: 'Content Creators',
    hero: 'Stop trading time for followers.',
    sub: "You're creating great content but struggling to stay consistent, grow your audience, and monetise. Gramify handles everything — posting, engagement, DMs — so you can focus on what you do best: creating.",
    stats: [
      { val: '+312%', label: 'Follower growth in 90 days' },
      { val: '15hrs', label: 'Saved per week on average' },
      { val: '4.2×', label: 'Higher engagement rate' },
    ],
    wins: [
      'Consistent posting schedule 7 days a week without lifting a finger',
      'AI captions written in your exact voice and style',
      'Automated engagement with your target audience to grow faster',
      'DM funnels to convert followers into brand deal and collaboration leads',
      'Story automation to keep followers engaged between main posts',
      'Competitor audience targeting to find new followers who love your niche',
    ],
    features: [
      { icon: '✍️', title: 'AI caption writing', desc: 'Your voice, your style, every time. The AI learns from your existing posts to write captions that sound exactly like you.' },
      { icon: '📅', title: 'Auto-scheduling', desc: 'Posts go out at peak times automatically. No more manually scheduling — everything is handled.' },
      { icon: '💬', title: 'Engagement automation', desc: 'Like, comment, and follow on autopilot to grow your audience 24/7 without any manual effort.' },
      { icon: '📊', title: 'Growth reports', desc: 'Weekly stats delivered to your inbox so you always know what is working and where you are growing.' },
    ],
    ctaText: 'Start growing as a creator',
  },
  'ecommerce-brands': {
    title: 'E-commerce Brands',
    hero: 'Turn Instagram into a 24/7 sales channel.',
    sub: "Your products deserve to be seen. Gramify automates your Instagram presence — from daily product posts to DM follow-ups — turning followers into customers while you focus on running your business.",
    stats: [
      { val: '+220%', label: 'DM-to-purchase conversion' },
      { val: '$18k', label: 'Annual saving vs. hiring a manager' },
      { val: '24/7', label: 'DM response coverage for leads' },
    ],
    wins: [
      'Product posts published daily with AI-written captions that convert',
      'Automated DM funnels that qualify buyers and drive them to checkout',
      'Abandoned cart DM reminders that recover lost sales passively',
      'Competitor audience targeting to find customers already buying in your niche',
      'Story automation showcasing products, offers, and customer reviews',
      'UGC detection and resharing to build social proof automatically',
    ],
    features: [
      { icon: '🛒', title: 'Product promotion', desc: 'Daily product posts on autopilot. Every item gets its moment, every day.' },
      { icon: '💬', title: 'DM sales funnels', desc: 'Turn every DM into a purchase opportunity with automated qualification and checkout links.' },
      { icon: '🎯', title: 'Audience targeting', desc: 'Find and engage your ideal buyers by targeting competitor audiences in your niche.' },
      { icon: '📈', title: 'Revenue tracking', desc: 'See exactly what Instagram earns you with attribution reports every week.' },
    ],
    ctaText: 'Calculate my e-commerce ROI',
  },
  'local-businesses': {
    title: 'Local Businesses',
    hero: 'Show up online without being online.',
    sub: "Running a local business means you're always busy — serving customers, managing staff, running operations. Gramify keeps your Instagram active 24/7, attracting local customers, answering enquiries, and driving bookings automatically.",
    stats: [
      { val: '12–15', label: 'New booking enquiries per week' },
      { val: '100%', label: 'DM response rate, every time' },
      { val: '3×', label: 'More local discovery and reach' },
    ],
    wins: [
      'Daily posts showcasing your business, offers, team, and local community',
      'Instant automated replies to every DM and comment — day and night',
      'Local hashtag and geotag strategy automatically optimised each post',
      'Story automation to keep followers engaged and remind them of you',
      'Booking enquiry DM flows that qualify and convert without any input from you',
      'Re-engagement campaigns for lapsed customers to bring them back',
    ],
    features: [
      { icon: '📍', title: 'Local targeting', desc: 'Reach customers in your area with geo-targeted content and hashtag strategies.' },
      { icon: '🗓️', title: 'Booking enquiries', desc: 'Turn DMs into appointments automatically with smart booking flows.' },
      { icon: '⚡', title: 'Instant responses', desc: '24/7 DM and comment replies so no enquiry ever goes unanswered.' },
      { icon: '📸', title: 'Daily content', desc: 'Fresh posts every day showcasing your business, zero effort from your team.' },
    ],
    ctaText: 'Get more local customers',
  },
  'coaches-consultants': {
    title: 'Coaches & Consultants',
    hero: 'Instagram is your #1 lead source — treat it that way.',
    sub: "High-ticket coaches and consultants need a steady stream of qualified leads. Gramify turns your Instagram into an automated lead generation machine that pre-qualifies prospects before they ever reach your calendar.",
    stats: [
      { val: '3–4×', label: 'More discovery calls booked per month' },
      { val: '0hrs', label: 'Spent manually qualifying leads' },
      { val: '90%', label: 'Faster response to new enquiries' },
    ],
    wins: [
      'Thought leadership content posted daily to establish authority in your niche',
      'DM funnels that pre-qualify leads before they ever land on your calendar',
      'Automated welcome sequences for new followers that nurture and educate',
      'Story CTAs that drive discovery call bookings passively every day',
      'Engagement automation that gets your content seen by your ideal client',
      'Re-engagement campaigns to warm up cold leads in your DMs',
    ],
    features: [
      { icon: '🧠', title: 'Thought leadership', desc: 'Position yourself as the go-to expert with daily insight posts in your voice.' },
      { icon: '🔍', title: 'Lead qualification', desc: 'DM funnels that filter and qualify leads so you only speak to serious prospects.' },
      { icon: '📞', title: 'Call booking funnels', desc: 'Automated DM sequences that guide warm leads to book a discovery call.' },
      { icon: '✉️', title: 'Nurture sequences', desc: 'Keep leads warm with follow-up DMs until they are ready to buy.' },
    ],
    ctaText: 'Start generating leads on autopilot',
  },
  'hospitality-events': {
    title: 'Hospitality & Events',
    hero: 'Fill tables, rooms, and venues with Instagram.',
    sub: "Whether you run a restaurant, hotel, or event space — Instagram is where your customers discover you. Gramify keeps you front of mind with daily posts, instant DM replies, and automated booking enquiry flows.",
    stats: [
      { val: '+35%', label: 'Direct booking enquiries from Instagram' },
      { val: 'Daily', label: 'Posting without your team doing a thing' },
      { val: '5min', label: 'Average DM response time, 24/7' },
    ],
    wins: [
      'Daily posts featuring specials, new menu items, events, and ambience shots',
      'Instant DM replies to booking enquiries any time of day or night',
      'Story polls and countdowns to drive event attendance and anticipation',
      'UGC detection and resharing to showcase happy customers and reviews',
      'Seasonal campaign automation for key dates and events throughout the year',
      'Local targeting to reach guests in your city or travel radius',
    ],
    features: [
      { icon: '🍽️', title: 'Event promotion', desc: 'Specials, events, and new launches posted automatically with beautiful captions.' },
      { icon: '🏨', title: 'Booking DMs', desc: 'Never miss a reservation enquiry with 24/7 automated DM responses.' },
      { icon: '📣', title: 'UGC resharing', desc: 'Automatically detect and reshare user content to build social proof.' },
      { icon: '🎉', title: 'Event countdowns', desc: 'Build hype and fill seats with automated story countdowns and teasers.' },
    ],
    ctaText: 'Fill my venue faster',
  },
  'marketing-agencies': {
    title: 'Marketing Agencies',
    hero: 'Scale your agency without scaling your headcount.',
    sub: "Managing multiple client Instagram accounts is time-consuming and expensive. Gramify lets you deliver better results for more clients with the same team — dramatically boosting your margins and client retention.",
    stats: [
      { val: '60%', label: 'Reduction in manual hours per client' },
      { val: '5×', label: 'More clients per team member' },
      { val: '+40%', label: 'Improvement in client retention rate' },
    ],
    wins: [
      'Manage all client accounts from one unified dashboard',
      'AI generates on-brand content for each client automatically with their voice',
      'White-label reporting delivered directly to clients under your brand',
      'DM automation that generates leads for every client account, 24/7',
      'Bulk actions across multiple accounts to scale efficiently',
      'Client-facing dashboards so they see results without bugging your team',
    ],
    features: [
      { icon: '🏢', title: 'Multi-account management', desc: 'All client accounts managed from a single dashboard with per-client controls.' },
      { icon: '🏷️', title: 'White-label reports', desc: 'Beautiful weekly reports under your agency branding, auto-delivered to clients.' },
      { icon: '⚙️', title: 'Bulk automation', desc: 'Scale actions across all client accounts simultaneously.' },
      { icon: '💼', title: 'Client dashboards', desc: 'Give clients live performance views without any manual reporting from your team.' },
    ],
    ctaText: 'Scale my agency with Gramify',
  },
}

export async function generateStaticParams() {
  return Object.keys(useCases).map((slug) => ({ slug }))
}

export default function UseCasePage({ params }: { params: { slug: string } }) {
  const data = useCases[params.slug]
  if (!data) notFound()

  return (
    <>
      {/* Hero */}
      <section style={{ background: 'var(--bg)', padding: '100px 48px 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '600px', height: '400px',
          background: 'radial-gradient(ellipse at center, rgba(0,200,150,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--uc-bg)', border: '1px solid var(--border-h)', borderRadius: '100px', padding: '6px 16px', marginBottom: '28px', fontSize: '13px', color: 'var(--green)' }}>
            {data.title}
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(36px, 5vw, 60px)', color: 'var(--text)', marginBottom: '20px', lineHeight: 1.1 }}>
            {data.hero}
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--muted)', maxWidth: '640px', margin: '0 auto 40px', lineHeight: 1.7, fontWeight: 300 }}>
            {data.sub}
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/calculator" className="btn-green" style={{ fontSize: '15px', padding: '15px 32px' }}>
              {data.ctaText} →
            </Link>
            <Link href="/pricing" className="btn-ghost" style={{ fontSize: '15px', padding: '15px 32px' }}>
              See pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: 'var(--bg-alt)', padding: '60px 48px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {data.stats.map((s) => (
              <div key={s.label} className="stat-box" style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '42px', color: 'var(--green)', marginBottom: '8px' }}>{s.val}</div>
                <div style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.5 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wins */}
      <section style={{ background: 'var(--bg)', padding: '80px 48px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'start' }}>
          <div>
            <div className="section-label">What you get</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(28px, 3vw, 40px)', color: 'var(--text)', marginBottom: '32px' }}>
              Everything handled, automatically.
            </h2>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {data.wins.map((w, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '15px', color: 'var(--faint)', lineHeight: 1.6 }}>
                  <span style={{ color: 'var(--green)', marginTop: '2px', flexShrink: 0, fontSize: '16px' }}>→</span>
                  {w}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="section-label">Key features</div>
            {data.features.map((f) => (
              <div key={f.title} className="feat-card">
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{ fontSize: '28px', flexShrink: 0 }}>{f.icon}</div>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '16px', color: 'var(--text)', marginBottom: '6px' }}>{f.title}</div>
                    <div style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6, fontWeight: 300 }}>{f.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--bg-alt)', padding: '100px 48px' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--text)', marginBottom: '16px', lineHeight: 1.15 }}>
            Ready to automate your Instagram?
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--muted)', marginBottom: '36px', fontWeight: 300 }}>
            See your projected ROI in under 2 minutes. No commitment required.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/calculator" className="btn-green" style={{ fontSize: '15px', padding: '15px 32px' }}>
              Calculate my ROI →
            </Link>
            <Link href="/contact" className="btn-ghost" style={{ fontSize: '15px', padding: '15px 32px' }}>
              Talk to us first
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
