import React from 'react'
import useReveal from '../hooks/useReveal'
import studioImg from '../assets/images/studio/studio-intro.jpg'

function StudioIntro() {
  const imgRef = useReveal()
  const textRef = useReveal()

  return (
    <section className='relative overflow-hidden bg-neutral-950 py-24'>
      <div className='absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_rgba(180,130,50,0.08),_transparent_60%)]' />

      <div className='mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center lg:px-8'>
        {/* Image placeholder */}
        <div ref={imgRef} className='reveal reveal-fade-right relative aspect-[4/5] overflow-hidden rounded-3xl' style={{ animationDuration: '1s' }}>
          <img src={studioImg} alt='LensCraft Studio' loading='lazy' className='h-full w-full object-cover' />
          <div className='absolute inset-0 bg-gradient-to-t from-neutral-950/40 to-transparent' />
        </div>

        {/* Text content */}
        <div ref={textRef} className='reveal reveal-fade-left space-y-6' style={{ animationDuration: '1s' }}>
          <p className='text-xs font-semibold uppercase tracking-[0.5em] text-amber-400/80'>
            Our Studio
          </p>
          <h2 className='text-4xl leading-tight text-white sm:text-5xl lg:text-6xl'>
            Where Light Meets <span className='italic'>Artistry</span>
          </h2>
          <p className='text-lg leading-8 text-white/50 sm:text-xl sm:leading-9'>
            Founded in 2015, LensCraft has grown from a one-person studio into an
            award-winning photography team. We specialize in creating images that feel
            as authentic as the people in them.
          </p>
          <div className='grid grid-cols-3 gap-6 border-t border-white/10 pt-8'>
            <div>
              <p className='text-3xl font-semibold text-amber-400'>10+</p>
              <p className='mt-1 text-sm text-white/40'>Years Experience</p>
            </div>
            <div>
              <p className='text-3xl font-semibold text-amber-400'>2k+</p>
              <p className='mt-1 text-sm text-white/40'>Projects Done</p>
            </div>
            <div>
              <p className='text-3xl font-semibold text-amber-400'>50+</p>
              <p className='mt-1 text-sm text-white/40'>Awards Won</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StudioIntro
