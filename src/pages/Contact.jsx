import React, { useState } from 'react'
import useReveal from '../hooks/useReveal'
import { useToast } from '../components/Toast'

function Contact() {
  const headerRef = useReveal()
  const formRef = useReveal()
  const infoRef = useReveal()
  const addToast = useToast()

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    if (errors[field]) setErrors((er) => ({ ...er, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const v = validate()
    if (Object.keys(v).length) { setErrors(v); return }
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setForm({ name: '', email: '', subject: '', message: '' })
      addToast('Message sent! We will respond within 24 hours.')
    }, 1200)
  }

  const inputCls = (field) =>
    `w-full rounded-2xl border bg-neutral-900 px-4 py-3 text-white outline-none transition focus:border-amber-400 ${
      errors[field] ? 'border-red-500/60' : 'border-white/10'
    }`

  return (
    <main className='mx-auto max-w-7xl px-6 py-16 lg:px-8'>
      <div ref={headerRef} className='reveal reveal-fade-up mb-14 max-w-2xl'>
        <p className='text-xs font-semibold uppercase tracking-[0.5em] text-amber-400/80'>
          Contact
        </p>
        <h1 className='mt-4 text-4xl text-white sm:text-5xl lg:text-6xl'>
          Get in <span className='italic'>Touch</span>
        </h1>
        <p className='mt-5 text-lg leading-relaxed text-white/50 sm:text-xl'>
          Have a project in mind or want to learn more? Reach out and we will get back to
          you within 24 hours.
        </p>
      </div>

      <div className='grid gap-12 lg:grid-cols-[1.1fr_0.9fr]'>
        {/* Contact form */}
        <section ref={formRef} className='reveal reveal-fade-right rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur'>
          <form className='grid gap-6' onSubmit={handleSubmit} noValidate>
            <div className='grid gap-6 sm:grid-cols-2'>
              <div>
                <label className='mb-2 block text-sm text-white/50' htmlFor='contact-name'>
                  Name
                </label>
                <input className={inputCls('name')} id='contact-name' placeholder='Your name' type='text' value={form.name} onChange={set('name')} />
                {errors.name && <p className='mt-1.5 text-xs text-red-400'>{errors.name}</p>}
              </div>
              <div>
                <label className='mb-2 block text-sm text-white/50' htmlFor='contact-email'>
                  Email
                </label>
                <input className={inputCls('email')} id='contact-email' placeholder='you@example.com' type='email' value={form.email} onChange={set('email')} />
                {errors.email && <p className='mt-1.5 text-xs text-red-400'>{errors.email}</p>}
              </div>
            </div>

            <div>
              <label className='mb-2 block text-sm text-white/50' htmlFor='contact-subject'>
                Subject
              </label>
              <input className={inputCls('subject')} id='contact-subject' placeholder='What is this about?' type='text' value={form.subject} onChange={set('subject')} />
            </div>

            <div>
              <label className='mb-2 block text-sm text-white/50' htmlFor='contact-message'>
                Message
              </label>
              <textarea className={`min-h-36 ${inputCls('message')}`} id='contact-message' placeholder='Tell us about your project or question' value={form.message} onChange={set('message')} />
              {errors.message && <p className='mt-1.5 text-xs text-red-400'>{errors.message}</p>}
            </div>

            <button
              className='rounded-full bg-amber-400 px-8 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-amber-300 disabled:opacity-50 disabled:cursor-not-allowed'
              type='submit'
              disabled={submitting}
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </section>

        {/* Contact info + map */}
        <section ref={infoRef} className='reveal reveal-fade-left space-y-8'>
          {/* Info cards */}
          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-1'>
            <div className='rounded-2xl border border-white/10 bg-white/[0.03] p-6'>
              <p className='text-xs uppercase tracking-[0.25em] text-amber-400'>Phone</p>
              <p className='mt-2 text-white/60'>+1 (555) 234-5678</p>
            </div>
            <div className='rounded-2xl border border-white/10 bg-white/[0.03] p-6'>
              <p className='text-xs uppercase tracking-[0.25em] text-amber-400'>Email</p>
              <p className='mt-2 text-white/60'>hello@lenscraft.studio</p>
            </div>
            <div className='rounded-2xl border border-white/10 bg-white/[0.03] p-6'>
              <p className='text-xs uppercase tracking-[0.25em] text-amber-400'>Address</p>
              <p className='mt-2 text-white/60'>42 Studio Lane, New York, NY 10012</p>
            </div>
          </div>

          {/* Google Maps embed */}
          <div className='aspect-video overflow-hidden rounded-2xl border border-white/10'>
            <iframe
              title='LensCraft Studio Location'
              src='https://maps.google.com/maps?q=42+Studio+Lane,+New+York,+NY+10012&t=&z=15&ie=UTF8&iwloc=&output=embed'
              className='h-full w-full border-0'
              style={{ filter: 'invert(90%) hue-rotate(180deg) brightness(0.95) contrast(0.9)' }}
              loading='lazy'
              allowFullScreen
              referrerPolicy='no-referrer-when-downgrade'
            />
          </div>

          {/* Social links */}
          <div>
            <p className='mb-3 text-xs uppercase tracking-[0.25em] text-amber-400'>Follow Us</p>
            <div className='flex gap-4'>
              <a href='#' className='rounded-xl border border-white/10 bg-white/[0.03] p-3 text-white/40 transition hover:text-amber-400' aria-label='Instagram'>
                <svg className='h-5 w-5' fill='currentColor' viewBox='0 0 24 24'><path d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z'/></svg>
              </a>
              <a href='#' className='rounded-xl border border-white/10 bg-white/[0.03] p-3 text-white/40 transition hover:text-amber-400' aria-label='Facebook'>
                <svg className='h-5 w-5' fill='currentColor' viewBox='0 0 24 24'><path d='M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'/></svg>
              </a>
              <a href='#' className='rounded-xl border border-white/10 bg-white/[0.03] p-3 text-white/40 transition hover:text-amber-400' aria-label='Twitter'>
                <svg className='h-5 w-5' fill='currentColor' viewBox='0 0 24 24'><path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'/></svg>
              </a>
              <a href='#' className='rounded-xl border border-white/10 bg-white/[0.03] p-3 text-white/40 transition hover:text-amber-400' aria-label='YouTube'>
                <svg className='h-5 w-5' fill='currentColor' viewBox='0 0 24 24'><path d='M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.546 12 3.546 12 3.546s-7.505 0-9.377.504A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.504 9.376.504 9.376.504s7.505 0 9.377-.504a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'/></svg>
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Contact