import React from 'react'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className='relative flex min-h-screen items-center justify-center overflow-hidden'>
      {/* Background layers */}
      <div className='absolute inset-0 -z-20 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black' />
      <div className='absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_50%,_rgba(120,80,40,0.35),_transparent_55%),radial-gradient(ellipse_at_80%_20%,_rgba(180,130,60,0.2),_transparent_50%)]' />
      {/* Decorative floating orbs */}
      <div className='absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-amber-400/[0.04] blur-3xl animate-[float_8s_ease-in-out_infinite]' />
      <div className='absolute bottom-1/3 right-1/4 -z-10 h-96 w-96 rounded-full bg-amber-600/[0.03] blur-3xl animate-[float_10s_ease-in-out_2s_infinite]' />

      {/* Content */}
      <div className='relative mx-auto max-w-5xl px-6 text-center'>
        <p className='mb-8 inline-block text-sm font-medium uppercase tracking-[0.5em] text-amber-400/90 animate-[fadeIn_1s_0.2s_cubic-bezier(0.16,1,0.3,1)_both]'>
          Professional Photography Studio
        </p>

        {/* Shimmer divider */}
        <div className='shimmer-line mx-auto mb-10 h-px w-32 animate-[fadeIn_1s_0.3s_both]' />

        <h1 className='text-5xl leading-[1.1] tracking-tight text-white sm:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] animate-[fadeUp_1.1s_0.4s_cubic-bezier(0.16,1,0.3,1)_both]'>
          Capturing Moments
          <br />
          <span className='gradient-text italic'>That Last Forever</span>
        </h1>
        <p className='mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/50 sm:text-xl animate-[fadeUp_1.1s_0.6s_cubic-bezier(0.16,1,0.3,1)_both]'>
          We create timeless portraits and cinematic stories through the art of light,
          composition, and genuine emotion.
        </p>
        <div className='mt-12 flex flex-wrap items-center justify-center gap-5 animate-[fadeUp_1.1s_0.8s_cubic-bezier(0.16,1,0.3,1)_both]'>
          <Link
            to='/portfolio'
            className='glow-pulse rounded-full bg-amber-400 px-10 py-4 text-base font-semibold text-black transition-all duration-300 hover:bg-amber-300 hover:shadow-xl hover:shadow-amber-400/25 hover:-translate-y-0.5'
          >
            View Portfolio
          </Link>
          <Link
            to='/booking'
            className='rounded-full border border-white/20 px-10 py-4 text-base font-medium text-white transition-all duration-300 hover:border-white/50 hover:bg-white/5 hover:-translate-y-0.5'
          >
            Book a Session
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className='absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 animate-[fadeIn_1s_1.2s_both]'>
        <span className='text-[10px] uppercase tracking-[0.3em] text-white/30'>Scroll</span>
        <div className='h-10 w-px bg-gradient-to-b from-white/30 to-transparent animate-bounce' />
      </div>
    </section>
  )
}

export default Hero