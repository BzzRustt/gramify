'use client'
import { useState } from 'react'
import Link from 'next/link'

const faqs = [
  {
    q: 'How quickly will I see results?',
    a: "Most clients see measurable improvements within the first 30 days — more consistent posting, higher engagement rates, and new followers. Significant growth typically becomes clear by 60–90 days as the AI optimises based on your account's specific data.",
  },
  {
    q: 'Do I need to give Gramify access to my Instagram account?',
    a: "Yes — we use the official Instagram API to connect to your account. We request only the permissions we need, and you can revoke access at any time. Your password is never stored or seen by our team.",
  },
  {
    q: 'Will the content really sound like me?',
    a: "Yes. Our AI is trained on your existing posts and we complete a detailed brand voice questionnaire with you during onboarding. Most clients find it difficult to tell AI-written captions from their own after the first few weeks.",
  },
  {
    q: 'Is this compliant with Instagram\'s terms of service?',
    a: "We operate within Instagram's official API limits and Terms of Service. All automation is designed to stay within safe thresholds. We have been operating since 2022 without any of our clients receiving account restrictions related to our service.",
  },
  {
    q: 'What happens after the 48-hour setup?',
    a: "Your automations go live and start working immediately. You receive a welcome report showing your baseline metrics. From week 2 onwards, you receive weekly performance reports and our team makes ongoing optimisations to improve results month on month.",
  },
  {
    q: 'Can I pause or stop at any time?',
    a: "Yes. There are no contracts or lock-in periods. You can pause your account at any time from your dashboard and resume whenever you like. If you cancel, all automations stop immediately and your account returns to its previous state.",
  },
]

export default function HowItWorksPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const steps = [
    {
      icon: '🎯',
      num: '01',
      title: 'Tell us your goals',
      short: 'Onboarding questionnaire',
      desc: "We start with a comprehensive onboarding questionnaire covering your business, target audience, content goals, and the outcomes you care most about. This takes around 15 minutes and is the foundation of everything we build for you. You'll share your brand guidelines, tone of voice, any content you love, and accounts you admire. The more detail you give us here, the more accurate and on-brand your automations will be from day one.",
      checklist: [
        'Business and brand questionnaire',
        'Target audience definition',
        'Content goals and KPIs',
        'Brand voice and tone examples',
        'Competitor and inspiration accounts',
        'Current Instagram account access',
      ],
    },
    {
      icon: '⚡',
      num: '02',
      title: 'We configure your AI',
      short: '48-hour setup',
      desc: "Our team takes everything you have shared and configures your complete automation stack within 48 hours. This includes your AI content strategy (posting schedule, content mix, caption style), your DM automation flows (welcome sequences, lead qualification funnels, FAQ responses), your engagement rules (who to target, what actions to take), and your analytics dashboard. You receive a setup summary to review before anything goes live.",
      checklist: [
        'AI trained on your brand voice',
        'Content calendar built for month 1',
        'DM funnels written and configured',
        'Engagement targeting set up',
        'Hashtag strategy researched',
        'Analytics dashboard connected',
      ],
    },
    {
      icon: '🚀',
      num: '03',
      title: 'Your automation goes live',
      short: 'Day 1 and beyond',
      desc: "On go-live day, your first posts are scheduled and your DM automations activate. From this point your Instagram is running on autopilot — posting at optimal times, engaging with your target audience, responding to DMs and comments, and capturing leads 24/7. You can log into your dashboard at any time to see live activity, pause automations, or make changes. Our team is always available to help if you need anything.",
      checklist: [
        'First week of posts auto-published',
        'DM welcome sequences active',
        'Engagement automation running',
        'Comment responses live',
        'Lead funnels capturing enquiries',
        'Dashboard access provided',
      ],
    },
    {
      icon: '📊',
      num: '04',
      title: 'Watch your results grow',
      short: 'Ongoing optimisation',
      desc: "Every Monday you receive your weekly performance report showing follower growth, engagement rate, DM activity, leads captured, and revenue attributed (where applicable). Our team reviews these results monthly and makes proactive optimisations — updating your targeting, refreshing your content strategy, and improving your DM flows based on what the data shows. As your account grows, we scale your automation strategy with it.",
      checklist: [
        'Weekly performance report delivered',
        'Monthly strategy review call',
        'Ongoing content optimisation',
        'Targeting lists refreshed monthly',
        'DM flow A/B testing',
        'Quarterly strategy update',
      ],
    },
  ]

  return (
    <>
      {/* Hero */}
      <section style={{ background: 'var(--bg)', padding: '100px 48px 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '700px', height: '500px',
          background: 'radial-gradient(ellipse at center, rgba(0,200,150,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '24px' }}>How it works</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(40px, 5vw, 64px)', color: 'var(--text)', marginBottom: '20px', lineHeight: 1.1 }}>
            Set up once.<br />Grow forever.
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--muted)', maxWidth: '580px', margin: '0 auto 40px', lineHeight: 1.7, fontWeight: 300 }}>
            We handle the entire setup for you in under 48 hours. After that, your Instagram grows on autopilot — and we keep optimising it every month.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/calculator" className="btn-green" style={{ fontSize: '15px', padding: '15px 32px' }}>
              Get started →
            </Link>
            <Link href="/pricing" className="btn-ghost" style={{ fontSize: '15px', padding: '15px 32px' }}>
              View pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section style={{ background: 'var(--bg-alt)', padding: '80px 48px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            {steps.map((step, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start', padding: '40px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '24px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
                    <div style={{ fontSize: '36px' }}>{step.icon}</div>
                    <div>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '11px', fontWeight: 700, color: 'var(--green)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{step.num}</div>
                      <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '22px', color: 'var(--text)' }}>{step.title}</h2>
                    </div>
                  </div>
                  <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: 1.8, fontWeight: 300 }}>{step.desc}</p>
                </div>
                <div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '12px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
                    {step.short}
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {step.checklist.map((item) => (
                      <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--faint)' }}>
                        <span style={{ color: 'var(--green)', fontSize: '12px', flexShrink: 0 }}>✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's included in setup */}
      <section style={{ background: 'var(--bg)', padding: '80px 48px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Setup</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--text)' }}>
              What&apos;s included in your setup
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {[
              { icon: '🧠', title: 'Brand voice training', desc: 'Your AI is trained on your content and voice before writing a single caption.' },
              { icon: '📅', title: '30-day content calendar', desc: 'A full month of content planned, written, and scheduled before you go live.' },
              { icon: '💬', title: 'DM funnel setup', desc: 'Welcome messages, lead qualification, and FAQ responses all configured.' },
              { icon: '🎯', title: 'Audience targeting', desc: 'Ideal follower definition and targeting parameters set for your niche.' },
              { icon: '🔖', title: 'Hashtag strategy', desc: 'Researched hashtag sets for your niche, ready to use and test from day one.' },
              { icon: '📊', title: 'Analytics dashboard', desc: 'Connected and baselining from day one so you can see progress from week 1.' },
            ].map((item) => (
              <div key={item.title} className="card">
                <div style={{ fontSize: '28px', marginBottom: '12px' }}>{item.icon}</div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '16px', color: 'var(--text)', marginBottom: '6px' }}>{item.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, fontWeight: 300 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video placeholder */}
      <section style={{ background: 'var(--bg-alt)', padding: '60px 48px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '24px', overflow: 'hidden', aspectRatio: '16/7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '80px', height: '80px', borderRadius: '50%',
                background: 'rgba(0,200,150,0.15)', border: '1px solid rgba(0,200,150,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px', cursor: 'pointer',
              }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="var(--green)">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
              <p style={{ color: 'var(--text)', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '18px', marginBottom: '8px' }}>See the setup process in action</p>
              <p style={{ color: 'var(--muted)', fontSize: '14px' }}>A 3-minute walkthrough of how we configure your Gramify account</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: 'var(--bg)', padding: '80px 48px' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>FAQ</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--text)' }}>
              Common questions
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '4px 0',
                  }}
                >
                  <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '16px', color: 'var(--text)', textAlign: 'left' }}>{faq.q}</span>
                  <span style={{ color: 'var(--green)', fontSize: '20px', flexShrink: 0, marginLeft: '16px', transition: 'transform 0.2s', transform: openFaq === i ? 'rotate(45deg)' : 'none' }}>+</span>
                </button>
                {openFaq === i && (
                  <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: 1.7, marginTop: '12px', fontWeight: 300 }}>{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--bg-alt)', padding: '100px 48px' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--text)', marginBottom: '16px', lineHeight: 1.15 }}>
            Ready to hand over your Instagram?
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--muted)', marginBottom: '36px', fontWeight: 300 }}>
            Calculate your ROI in 2 minutes and see which plan is right for you.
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
