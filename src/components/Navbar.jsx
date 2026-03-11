import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 animate-[fadeDown_0.8s_cubic-bezier(0.16,1,0.3,1)_both] ${
        scrolled ? 'bg-neutral-950/90 shadow-lg shadow-black/20 backdrop-blur-md' : ''
      }`}
    >
      <nav className='mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8'>
        {/* Logo */}
        <Link to='/' className='group flex items-center gap-2'>
          <span className='font-heading text-xl tracking-[0.35em] uppercase text-white transition-colors duration-300 group-hover:text-amber-400'>
            Lens<span className='font-semibold text-amber-400 transition-colors duration-300 group-hover:text-white'>Craft</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className='hidden items-center gap-8 text-[0.8rem] tracking-widest uppercase text-white/60 md:flex'>
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                className={({ isActive }) =>
                  `transition-colors duration-300 hover:text-white ${isActive ? 'text-white' : ''}`
                }
                to={item.to}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          className='hidden rounded-full border border-amber-400/60 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-amber-400 transition-all duration-300 hover:bg-amber-400 hover:text-black hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-400/20 md:inline-flex'
          to='/booking'
        >
          Book a Shoot
        </Link>

        {/* Mobile menu button */}
        <button
          className='md:hidden text-white'
          onClick={() => setOpen(!open)}
          aria-label='Toggle menu'
        >
          <svg className='h-6 w-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            {open ? (
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
            ) : (
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className='mobile-menu-enter border-t border-white/10 bg-black/95 backdrop-blur md:hidden'>
          <ul className='flex flex-col gap-1 px-6 py-4'>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-sm transition-colors ${isActive ? 'bg-white/10 text-white' : 'text-white/70 hover:text-white'}`
                  }
                  to={item.to}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link
                className='mt-2 block rounded-full border border-amber-400/60 px-5 py-3 text-center text-sm font-medium text-amber-400 transition hover:bg-amber-400 hover:text-black'
                to='/booking'
                onClick={() => setOpen(false)}
              >
                Book a Shoot
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

export default Navbar