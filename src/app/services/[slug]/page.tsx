import Link from 'next/link'
import { notFound } from 'next/navigation'

export const dynamic = 'force-static'

const services: Record<string, {
  title: string
  tagline: string
  hero: string
  sub: string
  features: { icon: string; title: string; desc: string }[]
  howItWorks: { step: string; title: string; desc: string }[]
  result: string
}> = {
  'content-production': {
    title: 'Content Production',
    tagline: 'Content Production & Scheduled Publishing',
    hero: 'Content that sounds like you, published without you.',
    sub: 'AI writes captions in your brand voice, researches hashtags, builds a full content calendar, and publishes at the perfect time — every day, automatically.',
    features: [
      { icon: '✍️', title: 'AI caption writing', desc: 'The AI learns your brand voice from your existing content and writes captions that sound exactly like you every time.' },
      { icon: '🔍', title: 'Hashtag research', desc: 'Automatically discovers and tests the best hashtags for your niche, updating them regularly for maximum reach.' },
      { icon: '📅', title: 'Content calendar & scheduling', desc: 'A full monthly content calendar built and managed for you — no more staring at a blank page on posting day.' },
      { icon: '⚡', title: 'Auto-publish at optimal times', desc: 'Posts go live automatically at the exact times your audience is most active, maximising every post\'s reach.' },
      { icon: '🎨', title: 'Carousel & story templates', desc: 'Pre-built templates for carousels and stories keep your feed cohesive and save hours of design time.' },
      { icon: '🎬', title: 'Reel script writing', desc: 'Get reel scripts written in your voice — hooks, value points, CTAs — ready for you to record in minutes.' },
    ],
    howItWorks: [
      { step: '01', title: 'Brand voice onboarding', desc: 'We analyse your existing content, ask about your tone, values, and audience to teach the AI your unique style.' },
      { step: '02', title: 'Content strategy setup', desc: 'We build a content mix strategy — educational, promotional, engagement, and personal posts — tailored to your goals.' },
      { step: '03', title: 'Calendar creation & review', desc: 'Your first monthly calendar is created. You review and approve — one time, then it runs on autopilot going forward.' },
      { step: '04', title: 'Auto-publish & optimise', desc: 'Content goes live automatically. Each month we review performance and refine the strategy based on what works.' },
    ],
    result: 'Businesses using Gramify for content production post 7× more consistently and see an average +148% engagement rate within 60 days.',
  },
  'audience-growth': {
    title: 'Audience Growth',
    tagline: 'Audience Growth & Engagement',
    hero: 'Reach your ideal audience — automatically.',
    sub: 'Proactively engage with your target audience using smart targeting, automated engagement, and competitor audience strategies that grow your following 24/7.',
    features: [
      { icon: '❤️', title: 'Auto-like target audience posts', desc: 'Automatically like posts from your ideal audience to get noticed and drive organic profile visits and follows.' },
      { icon: '🔄', title: 'Smart follow/unfollow', desc: 'Follow targeted accounts and manage unfollows intelligently to grow your audience without triggering spam flags.' },
      { icon: '👁️', title: 'Story view automation', desc: 'Automatically view stories from targeted accounts to increase your visibility and attract relevant followers.' },
      { icon: '🎯', title: 'Competitor audience targeting', desc: 'Target the followers of competitors and complementary accounts — people already interested in what you offer.' },
      { icon: '🔎', title: 'Niche audience filtering', desc: 'Filter by engagement rate, follower count, and bio keywords to only engage with high-quality, relevant accounts.' },
      { icon: '🤝', title: 'Engagement pod automation', desc: 'Coordinate with complementary accounts for mutual engagement boosts at posting time.' },
    ],
    howItWorks: [
      { step: '01', title: 'Audience definition', desc: 'We work with you to define your ideal follower — their interests, location, competing accounts they follow.' },
      { step: '02', title: 'Targeting setup', desc: 'Targeting parameters are configured using hashtags, competitor accounts, and location data relevant to your niche.' },
      { step: '03', title: 'Automation goes live', desc: 'Smart engagement automation runs within Instagram\'s safe limits — growing your audience 24/7 without risk.' },
      { step: '04', title: 'Monthly optimisation', desc: 'Targeting lists are refreshed and engagement parameters tweaked monthly based on what is driving the most growth.' },
    ],
    result: 'Gramify clients see an average of +312% follower growth in their first 90 days with audience growth automation active.',
  },
  'dm-lead-conversion': {
    title: 'DM & Lead Conversion',
    tagline: 'DM & Lead Conversion',
    hero: 'Turn every follower into a potential customer.',
    sub: 'Turn followers into paying customers 24/7 with automated DM funnels that qualify leads, answer questions, and drive purchases — while you sleep.',
    features: [
      { icon: '🔑', title: 'Keyword-triggered DM funnels', desc: 'When someone comments or messages with trigger words, an automated DM funnel fires immediately to convert them.' },
      { icon: '👋', title: 'Welcome DM to new followers', desc: 'Every new follower gets a personalised welcome message that introduces your brand and starts a conversation.' },
      { icon: '✅', title: 'Lead qualification sequences', desc: 'Multi-step DM sequences that qualify prospects before they reach your calendar or checkout — saving you hours.' },
      { icon: '↩️', title: 'Auto-reply to story reactions', desc: 'When someone reacts to your story, an automatic DM opens a conversation and steers them toward a purchase.' },
      { icon: '🔗', title: 'Smart link-in-bio routing', desc: 'Dynamic link-in-bio that routes different visitors to different destinations based on their source and behaviour.' },
      { icon: '🛒', title: 'Abandoned cart DM reminders', desc: 'For e-commerce brands: automatically DM people who expressed interest but didn\'t complete a purchase.' },
    ],
    howItWorks: [
      { step: '01', title: 'Funnel mapping', desc: 'We map out your customer journey and design DM funnels for each entry point — new followers, story reactions, comments.' },
      { step: '02', title: 'Copy and sequence setup', desc: 'Our team writes the DM sequences in your brand voice. You review and approve before anything goes live.' },
      { step: '03', title: 'Triggers configured', desc: 'Keyword triggers, story reaction triggers, and new follower triggers are all set up and tested thoroughly.' },
      { step: '04', title: 'Monitor and optimise', desc: 'Weekly reports show open rates, reply rates, and conversions. We refine sequences monthly to improve performance.' },
    ],
    result: 'Gramify DM automation delivers an average +220% improvement in DM-to-sale conversion rate within 60 days of going live.',
  },
  'community-management': {
    title: 'Community Management',
    tagline: 'Community Management & Customer Support',
    hero: 'Your community, always looked after.',
    sub: "Keep your community warm, your brand reputation protected, and your audience engaged — with AI-powered comment and DM management that never takes a day off.",
    features: [
      { icon: '💬', title: 'AI comment replies on posts', desc: 'Relevant, on-brand replies to every comment on your posts — building community and boosting engagement signals.' },
      { icon: '🤖', title: 'Auto-responses to FAQ DMs', desc: 'Common questions like pricing, hours, and availability are answered instantly, any time of day.' },
      { icon: '🔄', title: 'Re-engagement campaigns', desc: 'Automatically reach out to followers who have gone quiet with personalised re-engagement messages.' },
      { icon: '🎂', title: 'Milestone & birthday DMs', desc: 'Send personalised messages for follower milestones, anniversaries, and special occasions.' },
      { icon: '📸', title: 'UGC detection & resharing', desc: 'Automatically detect when people post about your brand and reshare the best user-generated content.' },
      { icon: '🚨', title: 'Negative comment flagging', desc: 'Sensitive, negative, or spam comments are flagged for review immediately so you can respond appropriately.' },
    ],
    howItWorks: [
      { step: '01', title: 'Brand guidelines setup', desc: 'We document your brand voice, tone, and any restricted topics to ensure all replies reflect your values perfectly.' },
      { step: '02', title: 'FAQ library creation', desc: 'Your most common questions are catalogued and AI responses written and approved by you.' },
      { step: '03', title: 'Moderation rules configured', desc: 'Negative comment detection, spam filters, and escalation rules are set up to protect your brand.' },
      { step: '04', title: 'Live and monitoring', desc: 'Community management runs 24/7. A weekly digest shows you all interactions and any flagged items.' },
    ],
    result: 'Brands using Gramify community management see 3× higher comment engagement rates and a measurably improved brand sentiment score.',
  },
  'analytics-reporting': {
    title: 'Analytics & Reporting',
    tagline: 'Analytics & Reporting',
    hero: 'Know exactly what is working — and what is not.',
    sub: 'Understand your Instagram performance with automated weekly reports, real-time monitoring, actionable insights, and competitor benchmarking — no spreadsheets required.',
    features: [
      { icon: '📊', title: 'Weekly automated reports', desc: 'A clear, beautiful report lands in your inbox every Monday morning covering all key metrics from the previous week.' },
      { icon: '📈', title: 'Engagement rate monitoring', desc: 'Real-time tracking of your engagement rate with alerts when performance drops or spikes significantly.' },
      { icon: '⏰', title: 'Best time to post analysis', desc: 'Data-driven posting time recommendations based on when your specific audience is most active.' },
      { icon: '🔖', title: 'Hashtag performance tracking', desc: 'See exactly which hashtags are driving reach and which are dead weight — updated weekly.' },
      { icon: '🔍', title: 'Competitor benchmarking', desc: 'Track up to 5 competitor accounts and benchmark your performance against theirs every month.' },
      { icon: '💰', title: 'Revenue attribution', desc: 'For e-commerce brands: track which posts and DMs led to sales so you know your exact Instagram ROI.' },
    ],
    howItWorks: [
      { step: '01', title: 'Analytics connection', desc: 'We connect to your Instagram Business account and set up your reporting dashboard within 24 hours.' },
      { step: '02', title: 'Baseline establishment', desc: 'Your first week establishes baseline metrics so every report shows you exactly how much you have improved.' },
      { step: '03', title: 'Competitor setup', desc: 'Up to 5 competitor accounts are added for benchmarking so you always know where you stand in your market.' },
      { step: '04', title: 'Weekly insights delivery', desc: 'Every Monday you receive your report with top-line numbers, insights, and recommendations for the week ahead.' },
    ],
    result: 'Gramify clients who act on weekly analytics recommendations see 2.3× faster improvement in engagement rate compared to those who do not.',
  },
}

export async function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }))
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const data = services[params.slug]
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
            {data.tagline}
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(36px, 5vw, 58px)', color: 'var(--text)', marginBottom: '20px', lineHeight: 1.1 }}>
            {data.hero}
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--muted)', maxWidth: '640px', margin: '0 auto 40px', lineHeight: 1.7, fontWeight: 300 }}>
            {data.sub}
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/calculator" className="btn-green" style={{ fontSize: '15px', padding: '15px 32px' }}>
              Calculate my ROI →
            </Link>
            <Link href="/pricing" className="btn-ghost" style={{ fontSize: '15px', padding: '15px 32px' }}>
              See pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ background: 'var(--bg-alt)', padding: '80px 48px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Features</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--text)' }}>
              What&apos;s included
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {data.features.map((f) => (
              <div key={f.title} className="card">
                <div style={{ fontSize: '32px', marginBottom: '16px' }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '17px', color: 'var(--text)', marginBottom: '8px' }}>{f.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6, fontWeight: 300 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works for this service */}
      <section style={{ background: 'var(--bg)', padding: '80px 48px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Process</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--text)' }}>
              How it works
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {data.howItWorks.map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: '24px', paddingBottom: '36px', position: 'relative' }}>
                {/* Connector line */}
                {i < data.howItWorks.length - 1 && (
                  <div style={{
                    position: 'absolute', left: '19px', top: '48px', bottom: '0',
                    width: '2px', background: 'var(--border)',
                  }} />
                )}
                <div className="step-num" style={{ flexShrink: 0 }}>{step.step}</div>
                <div style={{ paddingTop: '8px' }}>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '18px', color: 'var(--text)', marginBottom: '8px' }}>{step.title}</h3>
                  <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: 1.7, fontWeight: 300 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Result callout */}
          <div style={{ background: 'var(--uc-bg)', border: '1px solid var(--border-h)', borderRadius: '16px', padding: '28px 32px', marginTop: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <span style={{ fontSize: '24px', flexShrink: 0 }}>📈</span>
              <p style={{ fontSize: '16px', color: 'var(--text)', lineHeight: 1.7, fontWeight: 400 }}>{data.result}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--bg-alt)', padding: '100px 48px' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--text)', marginBottom: '16px', lineHeight: 1.15 }}>
            Ready to get started?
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
