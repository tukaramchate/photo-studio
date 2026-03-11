import React from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'

const services = [
  {
    title: 'Wedding Photography',
    description: 'Full-day coverage of your special day with cinematic storytelling, candid moments, and a beautifully edited gallery.',
    icon: '💍',
  },
  {
    title: 'Portrait Sessions',
    description: 'Individual, couple, or family portraits in-studio or on-location with professional lighting and direction.',
    icon: '📸',
  },
  {
    title: 'Event Coverage',
    description: 'Corporate events, galas, conferences, and private celebrations documented with a photojournalistic approach.',
    icon: '🎉',
  },
  {
    title: 'Commercial & Brand',
    description: 'Product photography, headshots, and lifestyle imagery tailored to your brand identity and marketing goals.',
    icon: '🏢',
  },
]

const packages = [
  {
    name: 'Basic',
    price: '$299',
    description: 'Perfect for individuals & small sessions',
    features: ['1-hour session', '20 edited photos', '1 location', 'Online gallery', 'Digital delivery'],
    highlight: false,
  },
  {
    name: 'Standard',
    price: '$699',
    description: 'Most popular for events & portraits',
    features: ['3-hour session', '80 edited photos', '2 locations', 'Online gallery', 'Print-ready files', '1 outfit change'],
    highlight: true,
  },
  {
    name: 'Premium',
    price: '$1,299',
    description: 'Full coverage for weddings & commercial',
    features: ['Full-day coverage', '200+ edited photos', 'Unlimited locations', 'Premium album', 'Print-ready files', 'Short highlight video'],
    highlight: false,
  },
]

function Services() {
  const servicesHeaderRef = useReveal()
  const servicesGridRef = useReveal()
  const pricingHeaderRef = useReveal()
  const pricingGridRef = useReveal()

  return (
    <main>
      {/* Services section */}
      <section className='mx-auto max-w-7xl px-6 py-16 lg:px-8'>
        <div ref={servicesHeaderRef} className='reveal reveal-fade-up mb-14 max-w-2xl'>
          <p className='text-xs font-semibold uppercase tracking-[0.5em] text-amber-400/80'>
            Our Services
          </p>
          <h1 className='mt-4 text-4xl text-white sm:text-5xl lg:text-6xl'>
            What We <span className='italic'>Offer</span>
          </h1>
          <p className='mt-5 text-lg leading-relaxed text-white/50 sm:text-xl'>
            From intimate portraits to large-scale events, we bring the same level of
            artistry and attention to every project.
          </p>
        </div>

        <div ref={servicesGridRef} className='reveal reveal-fade-up stagger-children grid gap-6 sm:grid-cols-2'>
          {services.map((s) => (
            <article
              key={s.title}
              className='group card-hover rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-colors duration-300 hover:border-amber-400/30 hover:bg-white/[0.05]'
            >
              <span className='text-4xl'>{s.icon}</span>
              <h3 className='mt-5 text-xl font-medium text-white'>{s.title}</h3>
              <p className='mt-3 text-[0.95rem] leading-7 text-white/50'>{s.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Pricing section */}
      <section className='relative overflow-hidden bg-neutral-950 py-24'>
        <div className='absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(180,130,50,0.08),_transparent_55%)]' />

        <div className='mx-auto max-w-7xl px-6 lg:px-8'>
          <div ref={pricingHeaderRef} className='reveal reveal-fade-up mb-14 text-center'>
            <p className='text-xs font-semibold uppercase tracking-[0.5em] text-amber-400/80'>
              Pricing
            </p>
            <h2 className='mt-4 text-4xl text-white sm:text-5xl lg:text-6xl'>
              Photography <span className='italic'>Packages</span>
            </h2>
          </div>

          <div ref={pricingGridRef} className='reveal reveal-fade-up stagger-children grid gap-6 lg:grid-cols-3'>
            {packages.map((pkg) => (
              <article
                key={pkg.name}
                className={`relative card-hover rounded-3xl p-8 ${
                  pkg.highlight
                    ? 'border-2 border-amber-400/50 bg-amber-400/[0.05] shadow-lg shadow-amber-400/10'
                    : 'border border-white/10 bg-white/[0.03]'
                }`}
              >
                {pkg.highlight && (
                  <span className='absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-4 py-1 text-xs font-semibold text-black'>
                    Most Popular
                  </span>
                )}
                <h3 className='text-lg font-medium text-white'>{pkg.name}</h3>
                <p className='mt-1 text-sm text-white/40'>{pkg.description}</p>
                <p className='mt-5'>
                  <span className='text-4xl font-semibold text-white'>{pkg.price}</span>
                  <span className='text-sm text-white/40'> / session</span>
                </p>
                <ul className='mt-6 space-y-3'>
                  {pkg.features.map((f) => (
                    <li key={f} className='flex items-center gap-3 text-sm text-white/60'>
                      <svg className='h-4 w-4 shrink-0 text-amber-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to='/booking'
                  className={`mt-8 block rounded-full py-3 text-center text-sm font-medium transition-all duration-300 ${
                    pkg.highlight
                      ? 'bg-amber-400 text-black hover:bg-amber-300'
                      : 'border border-white/15 text-white hover:border-white/30 hover:bg-white/5'
                  }`}
                >
                  Choose {pkg.name}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Services