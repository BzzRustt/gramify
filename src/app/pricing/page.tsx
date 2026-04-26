'use client'
import { useState } from 'react'
import Link from 'next/link'

const plans = [
  {
    name: 'Starter',
    price: 99,
    desc: 'Perfect for solo creators and small businesses just getting started with Instagram automation.',
    features: [
      'AI content writing & publishing',
      'Hashtag research & optimisation',
      '3 posts per week',
      'Basic engagement automation',
      'Monthly performance report',
      '1 Instagram account',
      'Email support',
    ],
    featured: false,
    badge: null,
    cta: 'Get started with Starter',
  },
  {
    name: 'Growth',
    price: 299,
    desc: 'The complete Instagram growth engine for serious businesses ready to scale.',
    features: [
      'Everything in Starter',
      'Daily posting (7 posts/week)',
      'DM automation & lead funnels',
      'Advanced audience targeting',
      'Weekly reports + insights',
      'Story & reel automation',
      'Comment management',
      'Priority email & chat support',
      '2 Instagram accounts',
    ],
    featured: true,
    badge: 'Most popular',
    cta: 'Get started with Growth',
  },
  {
    name: 'Pro',
    price: 599,
    desc: 'For agencies and high-volume businesses that need maximum power and white-label capability.',
    features: [
      'Everything in Growth',
      'Up to 5 Instagram accounts',
      'White-label reporting',
      'Custom DM flow design',
      'Dedicated account manager',
      'Competitor benchmarking',
      'Revenue attribution tracking',
      'API access',
      'SLA guarantee',
      'Onboarding strategy call',
    ],
    featured: false,
    badge: null,
    cta: 'Get started with Pro',
  },
]

const compareFeatures = [
  { label: 'Posts per week', starter: '3', growth: '7', pro: '7+' },
  { label: 'AI caption writing', starter: true, growth: true, pro: true },
  { label: 'Hashtag research', starter: true, growth: true, pro: true },
  { label: 'Story automation', starter: false, growth: true, pro: true },
  { label: 'Reel script writing', starter: false, growth: true, pro: true },
  { label: 'DM automation & funnels', starter: false, growth: true, pro: true },
  { label: 'Audience targeting', starter: 'Basic', growth: 'Advanced', pro: 'Advanced' },
  { label: 'Comment management', starter: false, growth: true, pro: true },
  { label: 'Re-engagement campaigns', starter: false, growth: true, pro: true },
  { label: 'Instagram accounts', starter: '1', growth: '2', pro: 'Up to 5' },
  { label: 'Reports', starter: 'Monthly', growth: 'Weekly', pro: 'Weekly + custom' },
  { label: 'White-label reporting', starter: false, growth: false, pro: true },
  { label: 'Competitor benchmarking', starter: false, growth: false, pro: true },
  { label: 'Dedicated account manager', starter: false, growth: false, pro: true },
  { label: 'API access', starter: false, growth: false, pro: true },
  { label: 'Support', starter: 'Email', growth: 'Priority email & chat', pro: 'Dedicated manager' },
]

const faqs = [
  {
    q: "What's included in setup?",
    a: "All plans include a full setup: brand voice training, 30-day content calendar, DM flow configuration, audience targeting setup, hashtag research, and analytics dashboard connection. Setup is completed within 48 hours of onboarding.",
  },
  {
    q: 'Can I cancel anytime?',
    a: "Yes. There are no contracts or lock-in periods. You can cancel anytime from your dashboard and your automations will stop at the end of your billing period. No questions asked.",
  },
  {
    q: 'Do you manage my account directly?',
    a: "We use the official Instagram API to automate actions on your behalf within Instagram's safe usage guidelines. Our team configures and monitors your automations, but all actions are taken through approved API channels.",
  },
  {
    q: "Is this compliant with Instagram's terms?",
    a: "Yes. We operate exclusively through Instagram's official API and stay well within their rate limits. We have been running since 2022 with zero client accounts receiving restrictions related to our service.",
  },
  {
    q: 'What results can I expect in 30 days?',
    a: "In your first 30 days you should expect: more consistent posting, measurable follower growth (typically 10–25% increase), improved engagement rate, and new DM leads if you have DM automation active. Most significant results come in months 2 and 3 as the AI optimises.",
  },
]

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <>
      {/* Hero */}
      <section style={{ background: 'var(--bg)', padding: '100px 48px 60px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '600px', height: '400px',
          background: 'radial-gradient(ellipse at center, rgba(0,200,150,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div className="section-label" style={{ justifyContent: 'center', marginBottom: '24px' }}>Pricing</div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(40px, 5vw, 60px)', color: 'var(--text)', marginBottom: '20px', lineHeight: 1.1 }}>
          Simple, transparent pricing.
        </h1>
        <p style={{ fontSize: '18px', color: 'var(--muted)', fontWeight: 300, marginBottom: '8px' }}>
          No setup fees. No contracts. Cancel anytime.
        </p>
        <p style={{ fontSize: '15px', color: 'var(--muted)', fontWeight: 300 }}>
          Not sure which plan? <Link href="/calculator" style={{ color: 'var(--green)' }}>Use our ROI calculator →</Link>
        </p>
      </section>

      {/* Plans */}
      <section style={{ background: 'var(--bg)', padding: '40px 48px 80px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '48px' }}>
            {plans.map((plan) => (
              <div key={plan.name} className={`pricing-card${plan.featured ? ' featured' : ''}`}>
                {plan.badge && (
                  <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '0.1em', background: 'rgba(0,200,150,0.15)', padding: '4px 12px', borderRadius: '100px', alignSelf: 'flex-start' }}>
                    {plan.badge}
                  </div>
                )}
                <div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '20px', color: 'var(--text)', marginBottom: '4px' }}>{plan.name}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '12px' }}>
                    <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '48px', color: 'var(--text)' }}>${plan.price}</span>
                    <span style={{ fontSize: '15px', color: 'var(--muted)' }}>/mo</span>
                  </div>
                  <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.5, fontWeight: 300 }}>{plan.desc}</p>
                </div>

                <div style={{ height: '1px', background: 'var(--border)', margin: '4px 0' }} />

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                  {plan.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: 'var(--faint)' }}>
                      <span style={{ color: 'var(--green)', flexShrink: 0, marginTop: '1px' }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link href="/calculator" className={plan.featured ? 'btn-green' : 'btn-ghost'} style={{ textAlign: 'center', justifyContent: 'center' }}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>

          {/* Enterprise bar */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '32px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
            <div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '20px', color: 'var(--text)', marginBottom: '6px' }}>Enterprise / Custom</h3>
              <p style={{ fontSize: '15px', color: 'var(--muted)', fontWeight: 300 }}>
                Managing 10+ accounts? Running an agency? Need custom integrations or a bespoke solution? Let&apos;s build something together.
              </p>
            </div>
            <Link href="/contact" className="btn-green" style={{ whiteSpace: 'nowrap' }}>
              Contact us →
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section style={{ background: 'var(--bg-alt)', padding: '80px 48px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Compare</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--text)' }}>
              Plan comparison
            </h2>
          </div>

          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '20px', overflow: 'hidden' }}>
            <table className="compare-table">
              <thead>
                <tr style={{ background: 'var(--surface2)' }}>
                  <th style={{ width: '40%' }}>Feature</th>
                  <th style={{ textAlign: 'center' }}>Starter<br /><span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'var(--text)', fontSize: '16px' }}>$99/mo</span></th>
                  <th style={{ textAlign: 'center', color: 'var(--green)' }}>Growth<br /><span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'var(--text)', fontSize: '16px' }}>$299/mo</span></th>
                  <th style={{ textAlign: 'center' }}>Pro<br /><span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'var(--text)', fontSize: '16px' }}>$599/mo</span></th>
                </tr>
              </thead>
              <tbody>
                {compareFeatures.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--surface2)' }}>
                    <td style={{ fontSize: '14px', color: 'var(--muted)' }}>{row.label}</td>
                    <td style={{ textAlign: 'center' }}>
                      {typeof row.starter === 'boolean' ? (
                        row.starter
                          ? <span className="check">✓</span>
                          : <span className="cross">—</span>
                      ) : (
                        <span style={{ fontSize: '13px', color: 'var(--text)' }}>{row.starter}</span>
                      )}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      {typeof row.growth === 'boolean' ? (
                        row.growth
                          ? <span className="check">✓</span>
                          : <span className="cross">—</span>
                      ) : (
                        <span style={{ fontSize: '13px', color: 'var(--text)' }}>{row.growth}</span>
                      )}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      {typeof row.pro === 'boolean' ? (
                        row.pro
                          ? <span className="check">✓</span>
                          : <span className="cross">—</span>
                      ) : (
                        <span style={{ fontSize: '13px', color: 'var(--text)' }}>{row.pro}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: 'var(--bg)', padding: '80px 48px' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>FAQ</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--text)' }}>
              Pricing questions
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}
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
            Not sure which plan?
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--muted)', marginBottom: '36px', fontWeight: 300 }}>
            Use our ROI calculator to see your projected results and get a personalised recommendation in under 2 minutes.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/calculator" className="btn-green" style={{ fontSize: '15px', padding: '15px 32px' }}>
              Calculate my ROI →
            </Link>
            <Link href="/contact" className="btn-ghost" style={{ fontSize: '15px', padding: '15px 32px' }}>
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
