'use client'
import { useState } from 'react'
import Link from 'next/link'

type Goal = 'content-production' | 'audience-growth' | 'dm-lead-conversion' | 'community-management' | 'analytics-reporting'
type Setup = 'manager' | 'self' | 'neglected' | 'agency'

const goalOptions: { id: Goal; icon: string; title: string; desc: string }[] = [
  { id: 'content-production', icon: '📝', title: 'Content production & publishing', desc: 'I want consistent posts without the effort' },
  { id: 'audience-growth', icon: '📈', title: 'Audience growth & engagement', desc: 'I want more followers and better engagement' },
  { id: 'dm-lead-conversion', icon: '💬', title: 'DM & lead conversion', desc: 'I want to turn followers into leads and customers' },
  { id: 'community-management', icon: '🤝', title: 'Community management', desc: 'I want my comments and DMs handled automatically' },
  { id: 'analytics-reporting', icon: '📊', title: 'Analytics & reporting', desc: 'I want to understand what\'s working and track growth' },
]

const setupOptions: { id: Setup; icon: string; title: string; desc: string }[] = [
  { id: 'manager', icon: '👤', title: 'I have a social media manager', desc: 'Paying someone to run my Instagram' },
  { id: 'self', icon: '🙋', title: 'I manage it myself', desc: 'I handle all the posting, DMs, and engagement' },
  { id: 'neglected', icon: '😅', title: 'Inconsistently or barely at all', desc: 'Instagram is neglected' },
  { id: 'agency', icon: '🏢', title: 'Through an agency', desc: 'Paying a marketing agency' },
]

function formatCurrency(n: number) {
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}k`
  return `$${n}`
}

function formatNumber(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`
  if (n >= 1000) return `${(n / 1000).toFixed(0)}k`
  return `${n}`
}

export default function CalculatorPage() {
  const [step, setStep] = useState(1)
  const [goals, setGoals] = useState<Goal[]>([])
  const [setup, setSetup] = useState<Setup | null>(null)
  const [followers, setFollowers] = useState(5000)
  const [postsPerWeek, setPostsPerWeek] = useState(2)
  const [monthlyRevenue, setMonthlyRevenue] = useState(500)

  const toggleGoal = (g: Goal) => {
    setGoals((prev) => prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g])
  }

  // Calculation
  const calculate = () => {
    let mc = 0
    if (setup === 'manager') mc = 55000 * 1.28
    else if (setup === 'agency') mc = 36000
    else if (setup === 'self') mc = 15 * 52 * 35
    else mc = 0 // neglected

    const hasSalesOrLeads = goals.includes('dm-lead-conversion')
    const plan = hasSalesOrLeads ? 299 : 99
    const gc = plan * 12
    const fg = Math.round(followers * 3.12)
    const rb = Math.round(monthlyRevenue * 12 * 2.2)
    const sav = Math.round(mc - gc + (monthlyRevenue * 12 * 1.2))

    let recommendedPlan: { name: string; price: number; slug: string }
    if (hasSalesOrLeads) {
      recommendedPlan = { name: 'Growth Plan', price: 299, slug: 'growth' }
    } else if (setup === 'agency' || followers > 50000) {
      recommendedPlan = { name: 'Pro Plan', price: 599, slug: 'pro' }
    } else {
      recommendedPlan = { name: 'Starter Plan', price: 99, slug: 'starter' }
    }

    return { mc, plan, gc, fg, rb, sav, recommendedPlan, hasSalesOrLeads }
  }

  const results = step === 4 ? calculate() : null

  const reset = () => {
    setStep(1)
    setGoals([])
    setSetup(null)
    setFollowers(5000)
    setPostsPerWeek(2)
    setMonthlyRevenue(500)
  }

  const tabs = [
    { num: 1, label: 'Your goals' },
    { num: 2, label: 'Your setup' },
    { num: 3, label: 'Your account' },
    { num: 4, label: 'Your results' },
  ]

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '80px 48px' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>ROI Calculator</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(32px, 4vw, 48px)', color: 'var(--text)', marginBottom: '12px' }}>
            Calculate your ROI
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--muted)', fontWeight: 300 }}>
            Answer 4 quick questions and see your projected savings and growth with Gramify.
          </p>
        </div>

        {/* Progress tabs */}
        <div style={{ display: 'flex', gap: '0', marginBottom: '48px', background: 'var(--surface)', borderRadius: '16px', padding: '6px', border: '1px solid var(--border)' }}>
          {tabs.map((tab) => {
            const isDone = tab.num < step
            const isActive = tab.num === step
            return (
              <button
                key={tab.num}
                onClick={() => isDone && setStep(tab.num)}
                style={{
                  flex: 1,
                  background: isActive ? 'var(--uc-bg)' : 'transparent',
                  border: isActive ? '1px solid var(--border-h)' : '1px solid transparent',
                  borderRadius: '10px',
                  padding: '10px 8px',
                  cursor: isDone ? 'pointer' : 'default',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{
                  width: '24px', height: '24px', borderRadius: '50%',
                  background: isActive ? 'var(--green)' : isDone ? 'rgba(0,200,150,0.2)' : 'var(--step-n)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '11px', fontWeight: 700,
                  color: isActive ? '#0a0a0a' : isDone ? 'var(--green)' : 'var(--muted)',
                  fontFamily: 'Syne, sans-serif',
                }}>
                  {isDone ? '✓' : tab.num}
                </div>
                <span style={{
                  fontSize: '12px',
                  fontFamily: 'DM Sans, sans-serif',
                  color: isActive ? 'var(--green)' : isDone ? 'var(--tab-done)' : 'var(--muted)',
                  fontWeight: isActive ? 500 : 400,
                }}>
                  {tab.label}
                </span>
              </button>
            )
          })}
        </div>

        {/* Step 1: Goals */}
        {step === 1 && (
          <div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '28px', color: 'var(--text)', marginBottom: '8px' }}>
              What is your goal?
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--muted)', marginBottom: '32px', fontWeight: 300 }}>
              Select all that apply. We&apos;ll recommend the best plan for your needs.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
              {goalOptions.map((opt) => {
                const selected = goals.includes(opt.id)
                return (
                  <button
                    key={opt.id}
                    onClick={() => toggleGoal(opt.id)}
                    style={{
                      background: selected ? 'var(--uc-bg)' : 'var(--surface)',
                      border: `1px solid ${selected ? 'var(--border-h)' : 'var(--border)'}`,
                      borderRadius: '16px',
                      padding: '18px 20px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      textAlign: 'left',
                      transition: 'all 0.2s',
                    }}
                  >
                    <span style={{ fontSize: '24px', flexShrink: 0 }}>{opt.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '15px', color: selected ? 'var(--green)' : 'var(--text)', marginBottom: '2px' }}>{opt.title}</div>
                      <div style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 300 }}>{opt.desc}</div>
                    </div>
                    <div style={{
                      width: '20px', height: '20px', borderRadius: '6px', flexShrink: 0,
                      background: selected ? 'var(--green)' : 'transparent',
                      border: `2px solid ${selected ? 'var(--green)' : 'var(--border)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.2s',
                    }}>
                      {selected && <span style={{ color: '#0a0a0a', fontSize: '11px', fontWeight: 700 }}>✓</span>}
                    </div>
                  </button>
                )
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setStep(2)}
                disabled={goals.length === 0}
                className="btn-green"
                style={{ fontSize: '15px', padding: '14px 32px' }}
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Setup */}
        {step === 2 && (
          <div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '28px', color: 'var(--text)', marginBottom: '8px' }}>
              What is your current setup?
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--muted)', marginBottom: '32px', fontWeight: 300 }}>
              How are you currently managing your Instagram?
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
              {setupOptions.map((opt) => {
                const selected = setup === opt.id
                return (
                  <button
                    key={opt.id}
                    onClick={() => setSetup(opt.id)}
                    style={{
                      background: selected ? 'var(--uc-bg)' : 'var(--surface)',
                      border: `1px solid ${selected ? 'var(--border-h)' : 'var(--border)'}`,
                      borderRadius: '16px',
                      padding: '18px 20px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      textAlign: 'left',
                      transition: 'all 0.2s',
                    }}
                  >
                    <span style={{ fontSize: '24px', flexShrink: 0 }}>{opt.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '15px', color: selected ? 'var(--green)' : 'var(--text)', marginBottom: '2px' }}>{opt.title}</div>
                      <div style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 300 }}>{opt.desc}</div>
                    </div>
                    <div style={{
                      width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0,
                      background: selected ? 'var(--green)' : 'transparent',
                      border: `2px solid ${selected ? 'var(--green)' : 'var(--border)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.2s',
                    }}>
                      {selected && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#0a0a0a' }} />}
                    </div>
                  </button>
                )
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button onClick={() => setStep(1)} className="btn-ghost" style={{ fontSize: '15px', padding: '14px 28px' }}>
                ← Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!setup}
                className="btn-green"
                style={{ fontSize: '15px', padding: '14px 32px' }}
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Account details */}
        {step === 3 && (
          <div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '28px', color: 'var(--text)', marginBottom: '8px' }}>
              Tell us about your account
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--muted)', marginBottom: '36px', fontWeight: 300 }}>
              This helps us calculate your projected growth and savings.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '36px', marginBottom: '40px' }}>
              {/* Followers */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <label style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '15px', color: 'var(--text)' }}>
                    Current followers
                  </label>
                  <input
                    type="number"
                    value={followers}
                    min={500}
                    max={500000}
                    step={500}
                    onChange={(e) => setFollowers(Math.max(500, Math.min(500000, Number(e.target.value))))}
                    className="form-input"
                    style={{ width: '120px', textAlign: 'right', padding: '8px 14px' }}
                  />
                </div>
                <input
                  type="range"
                  min={500}
                  max={500000}
                  step={500}
                  value={followers}
                  onChange={(e) => setFollowers(Number(e.target.value))}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>500</span>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>500k</span>
                </div>
              </div>

              {/* Posts per week */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <label style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '15px', color: 'var(--text)' }}>
                    Posts per week currently
                  </label>
                  <input
                    type="number"
                    value={postsPerWeek}
                    min={0}
                    max={14}
                    step={1}
                    onChange={(e) => setPostsPerWeek(Math.max(0, Math.min(14, Number(e.target.value))))}
                    className="form-input"
                    style={{ width: '100px', textAlign: 'right', padding: '8px 14px' }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={14}
                  step={1}
                  value={postsPerWeek}
                  onChange={(e) => setPostsPerWeek(Number(e.target.value))}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>0</span>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>14</span>
                </div>
              </div>

              {/* Monthly revenue */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <label style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '15px', color: 'var(--text)' }}>
                    Monthly revenue from Instagram ($)
                  </label>
                  <input
                    type="number"
                    value={monthlyRevenue}
                    min={0}
                    max={50000}
                    step={100}
                    onChange={(e) => setMonthlyRevenue(Math.max(0, Math.min(50000, Number(e.target.value))))}
                    className="form-input"
                    style={{ width: '120px', textAlign: 'right', padding: '8px 14px' }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={50000}
                  step={100}
                  value={monthlyRevenue}
                  onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>$0</span>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>$50k</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button onClick={() => setStep(2)} className="btn-ghost" style={{ fontSize: '15px', padding: '14px 28px' }}>
                ← Back
              </button>
              <button onClick={() => setStep(4)} className="btn-green" style={{ fontSize: '15px', padding: '14px 32px' }}>
                See my results →
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Results */}
        {step === 4 && results && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <p style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 500 }}>
                Your projected annual saving
              </p>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(56px, 10vw, 80px)', color: 'var(--green)', lineHeight: 1, marginBottom: '12px' }}>
                {results.sav > 0 ? `$${Math.abs(results.sav).toLocaleString()}` : `$${Math.abs(results.sav).toLocaleString()}`}
              </div>
              <p style={{ fontSize: '15px', color: 'var(--muted)', fontWeight: 300 }}>
                {results.sav > 0
                  ? 'estimated annual saving + additional revenue with Gramify'
                  : 'projected net gain through additional revenue and efficiencies'}
              </p>
            </div>

            {/* Metric cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
              {[
                { label: 'Projected followers', val: formatNumber(results.fg), sub: 'in 12 months' },
                { label: 'Engagement lift', val: '+148%', sub: 'average improvement' },
                { label: 'Projected annual revenue', val: formatCurrency(results.rb), sub: 'from Instagram' },
              ].map((m) => (
                <div key={m.label} className="stat-box" style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '28px', color: 'var(--green)', marginBottom: '4px' }}>{m.val}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text)', fontWeight: 600, marginBottom: '2px' }}>{m.label}</div>
                  <div style={{ fontSize: '11px', color: 'var(--muted)' }}>{m.sub}</div>
                </div>
              ))}
            </div>

            {/* Recommended plan */}
            <div style={{ background: 'var(--pfeat)', border: '1px solid var(--border-h)', borderRadius: '20px', padding: '28px', marginBottom: '28px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                    Recommended for you
                  </div>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '24px', color: 'var(--text)', marginBottom: '4px' }}>
                    {results.recommendedPlan.name}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                    <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '36px', color: 'var(--text)' }}>
                      ${results.recommendedPlan.price}
                    </span>
                    <span style={{ fontSize: '14px', color: 'var(--muted)' }}>/month</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <Link href="/pricing" className="btn-green" style={{ fontSize: '14px', padding: '12px 24px' }}>
                    See our packages →
                  </Link>
                  <Link href="/contact" className="btn-gray" style={{ fontSize: '14px', padding: '11px 24px', textAlign: 'center', justifyContent: 'center' }}>
                    Talk to us first
                  </Link>
                </div>
              </div>

              {/* Why this plan */}
              <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                <p style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 300, lineHeight: 1.6 }}>
                  {results.hasSalesOrLeads
                    ? 'Based on your goal to convert leads via DMs, the Growth plan includes full DM automation, lead qualification funnels, and the targeting tools you need to turn followers into customers.'
                    : results.recommendedPlan.price === 599
                    ? 'Based on your current setup and account size, the Pro plan gives you the dedicated support, advanced targeting, and multi-account tools that match your scale.'
                    : 'Based on your goals, the Starter plan is the right entry point — with full AI content production and basic engagement automation to get you growing consistently.'}
                </p>
              </div>
            </div>

            {/* What you told us summary */}
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '20px 24px', marginBottom: '28px' }}>
              <h4 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '14px', color: 'var(--text)', marginBottom: '12px' }}>Based on your answers</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', gap: '8px', fontSize: '13px' }}>
                  <span style={{ color: 'var(--muted)', minWidth: '110px' }}>Goals:</span>
                  <span style={{ color: 'var(--text)' }}>{goals.map((g) => goalOptions.find((o) => o.id === g)?.title).join(', ')}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px', fontSize: '13px' }}>
                  <span style={{ color: 'var(--muted)', minWidth: '110px' }}>Current setup:</span>
                  <span style={{ color: 'var(--text)' }}>{setupOptions.find((o) => o.id === setup)?.title}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px', fontSize: '13px' }}>
                  <span style={{ color: 'var(--muted)', minWidth: '110px' }}>Followers:</span>
                  <span style={{ color: 'var(--text)' }}>{followers.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px', fontSize: '13px' }}>
                  <span style={{ color: 'var(--muted)', minWidth: '110px' }}>Monthly rev:</span>
                  <span style={{ color: 'var(--text)' }}>${monthlyRevenue.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Start over */}
            <div style={{ textAlign: 'center' }}>
              <button
                onClick={reset}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', fontSize: '13px', textDecoration: 'underline', fontFamily: 'DM Sans, sans-serif' }}
              >
                Start over
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
