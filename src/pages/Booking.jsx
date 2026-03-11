import React, { useState } from 'react'
import useReveal from '../hooks/useReveal'
import { useToast } from '../components/Toast'

const serviceTypes = ['Wedding Photography', 'Portrait Session', 'Event Coverage', 'Commercial & Brand']

function Booking() {
  const headerRef = useReveal()
  const formRef = useReveal()
  const sidebarRef = useReveal()
  const addToast = useToast()

  const [form, setForm] = useState({
    service: '', date: '', time: '', name: '', email: '', phone: '', message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.service) e.service = 'Please select a service'
    if (!form.date) e.date = 'Please choose a date'
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const v = validate()
    if (Object.keys(v).length) { setErrors(v); return }
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setForm({ service: '', date: '', time: '', name: '', email: '', phone: '', message: '' })
      addToast('Booking request submitted! We will get back to you within 24 hours.')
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
          Booking
        </p>
        <h1 className='mt-4 text-4xl text-white sm:text-5xl lg:text-6xl'>
          Book Your <span className='italic'>Photoshoot</span>
        </h1>
        <p className='mt-5 text-lg leading-relaxed text-white/50 sm:text-xl'>
          Fill in the details below and we will get back to you within 24 hours to
          confirm your session.
        </p>
      </div>

      <div className='grid gap-12 lg:grid-cols-[1.1fr_0.9fr]'>
        {/* Booking form */}
        <section ref={formRef} className='reveal reveal-fade-right rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur'>
          <form className='grid gap-6' onSubmit={handleSubmit} noValidate>
            {/* Service type */}
            <div>
              <label className='mb-2 block text-sm text-white/50' htmlFor='service'>
                Service Type
              </label>
              <select className={inputCls('service')} id='service' value={form.service} onChange={set('service')}>
                <option value=''>Select a service</option>
                {serviceTypes.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.service && <p className='mt-1.5 text-xs text-red-400'>{errors.service}</p>}
            </div>

            {/* Date & time */}
            <div className='grid gap-6 sm:grid-cols-2'>
              <div>
                <label className='mb-2 block text-sm text-white/50' htmlFor='date'>
                  Preferred Date
                </label>
                <input className={inputCls('date')} id='date' type='date' value={form.date} onChange={set('date')} />
                {errors.date && <p className='mt-1.5 text-xs text-red-400'>{errors.date}</p>}
              </div>
              <div>
                <label className='mb-2 block text-sm text-white/50' htmlFor='time'>
                  Preferred Time
                </label>
                <input className={inputCls('time')} id='time' type='time' value={form.time} onChange={set('time')} />
              </div>
            </div>

            {/* Name */}
            <div>
              <label className='mb-2 block text-sm text-white/50' htmlFor='book-name'>
                Full Name
              </label>
              <input className={inputCls('name')} id='book-name' placeholder='Your full name' type='text' value={form.name} onChange={set('name')} />
              {errors.name && <p className='mt-1.5 text-xs text-red-400'>{errors.name}</p>}
            </div>

            {/* Email & phone */}
            <div className='grid gap-6 sm:grid-cols-2'>
              <div>
                <label className='mb-2 block text-sm text-white/50' htmlFor='book-email'>
                  Email
                </label>
                <input className={inputCls('email')} id='book-email' placeholder='you@example.com' type='email' value={form.email} onChange={set('email')} />
                {errors.email && <p className='mt-1.5 text-xs text-red-400'>{errors.email}</p>}
              </div>
              <div>
                <label className='mb-2 block text-sm text-white/50' htmlFor='book-phone'>
                  Phone
                </label>
                <input className={inputCls('phone')} id='book-phone' placeholder='+1 (555) 000-0000' type='tel' value={form.phone} onChange={set('phone')} />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className='mb-2 block text-sm text-white/50' htmlFor='book-message'>
                Additional Details
              </label>
              <textarea className='min-h-28 w-full rounded-2xl border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none transition focus:border-amber-400' id='book-message' placeholder='Tell us about your project, location, number of people, etc.' value={form.message} onChange={set('message')} />
            </div>

            <button
              className='rounded-full bg-amber-400 px-8 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-amber-300 disabled:opacity-50 disabled:cursor-not-allowed'
              type='submit'
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit Booking Request'}
            </button>
          </form>
        </section>

        {/* Package summary cards */}
        <section ref={sidebarRef} className='reveal reveal-fade-left space-y-6'>
          <h2 className='text-xl font-medium text-white'>Quick Package Guide</h2>
          {[
            { name: 'Basic', price: '$299', time: '1 hour', photos: '20 photos' },
            { name: 'Standard', price: '$699', time: '3 hours', photos: '80 photos' },
            { name: 'Premium', price: '$1,299', time: 'Full day', photos: '200+ photos' },
          ].map((pkg) => (
            <article
              key={pkg.name}
              className='rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-amber-400/30'
            >
              <div className='flex items-center justify-between'>
                <h3 className='font-medium text-white'>{pkg.name}</h3>
                <span className='text-lg font-semibold text-amber-400'>{pkg.price}</span>
              </div>
              <div className='mt-3 flex gap-6 text-sm text-white/40'>
                <span>{pkg.time}</span>
                <span>{pkg.photos}</span>
              </div>
            </article>
          ))}

          <div className='rounded-2xl border border-amber-400/20 bg-amber-400/[0.05] p-6'>
            <p className='text-sm leading-6 text-white/50'>
              Not sure which package is right? No worries — just describe your needs in the
              form and we will recommend the best option for you.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Booking
