'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    businessType: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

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
        <div className="section-label" style={{ justifyContent: 'center', marginBottom: '24px' }}>Contact</div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(40px, 5vw, 64px)', color: 'var(--text)', marginBottom: '20px', lineHeight: 1.1 }}>
          Let&apos;s talk.
        </h1>
        <p style={{ fontSize: '18px', color: 'var(--muted)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.7, fontWeight: 300 }}>
          Whether you&apos;re ready to get started or just want to understand if Gramify is right for you — we&apos;d love to hear from you.
        </p>
      </section>

      {/* Form + info */}
      <section style={{ background: 'var(--bg)', padding: '40px 48px 100px' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '60px', alignItems: 'start' }}>
          {/* Form */}
          <div>
            {submitted ? (
              <div style={{ background: 'var(--uc-bg)', border: '1px solid var(--border-h)', borderRadius: '20px', padding: '48px', textAlign: 'center' }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>✅</div>
                <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '28px', color: 'var(--text)', marginBottom: '12px' }}>
                  Message sent!
                </h2>
                <p style={{ fontSize: '16px', color: 'var(--muted)', marginBottom: '28px', fontWeight: 300, lineHeight: 1.7 }}>
                  Thanks for reaching out. We&apos;ll get back to you within 1 business day — usually much sooner.
                </p>
                <Link href="/" className="btn-green">
                  Back to home
                </Link>
              </div>
            ) : (
              <div className="card" style={{ padding: '40px' }}>
                <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '22px', color: 'var(--text)', marginBottom: '28px' }}>
                  Send us a message
                </h2>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@yourbusiness.com"
                      required
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Business type
                    </label>
                    <select
                      name="businessType"
                      value={form.businessType}
                      onChange={handleChange}
                      required
                      className="form-input"
                    >
                      <option value="" disabled>Select your business type</option>
                      <option value="content-creator">Content Creator</option>
                      <option value="ecommerce">E-commerce Brand</option>
                      <option value="local-business">Local Business</option>
                      <option value="coach-consultant">Coach / Consultant</option>
                      <option value="hospitality-events">Hospitality / Events</option>
                      <option value="marketing-agency">Marketing Agency</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your business, your Instagram goals, and any questions you have..."
                      required
                      rows={5}
                      className="form-input"
                      style={{ resize: 'vertical', minHeight: '120px' }}
                    />
                  </div>

                  <button type="submit" className="btn-green" style={{ fontSize: '15px', padding: '15px 32px', alignSelf: 'flex-start' }}>
                    Send message →
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingTop: '8px' }}>
            <div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '18px', color: 'var(--text)', marginBottom: '8px' }}>
                Prefer to chat?
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--muted)', fontWeight: 300, lineHeight: 1.7 }}>
                Drop us an email and we&apos;ll get back to you within 1 business day.
              </p>
              <a href="mailto:gramify@example.com" style={{ color: 'var(--green)', fontWeight: 500, fontSize: '15px', marginTop: '8px', display: 'inline-block' }}>
                gramify@example.com
              </a>
            </div>

            <div style={{ height: '1px', background: 'var(--border)' }} />

            <div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '18px', color: 'var(--text)', marginBottom: '8px' }}>
                Response time
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--muted)', fontWeight: 300, lineHeight: 1.7 }}>
                We typically respond within a few hours during business hours (Mon–Fri, 9am–6pm GMT).
              </p>
            </div>

            <div style={{ height: '1px', background: 'var(--border)' }} />

            <div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '18px', color: 'var(--text)', marginBottom: '8px' }}>
                Not sure if Gramify is right for you?
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--muted)', fontWeight: 300, lineHeight: 1.7, marginBottom: '16px' }}>
                Use our ROI calculator to see your projected results before committing to anything.
              </p>
              <Link href="/calculator" className="btn-ghost" style={{ fontSize: '14px', padding: '12px 20px' }}>
                Try the calculator →
              </Link>
            </div>

            <div style={{ height: '1px', background: 'var(--border)' }} />

            {/* Social links */}
            <div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '15px', color: 'var(--text)', marginBottom: '12px' }}>
                Follow us
              </h3>
              <div style={{ display: 'flex', gap: '10px' }}>
                {[
                  { label: 'Instagram', icon: '📷' },
                  { label: 'Twitter / X', icon: '𝕏' },
                  { label: 'LinkedIn', icon: '💼' },
                ].map((s) => (
                  <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '8px 14px', fontSize: '13px', color: 'var(--muted)', cursor: 'pointer' }}>
                    <span style={{ marginRight: '6px' }}>{s.icon}</span>
                    {s.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
