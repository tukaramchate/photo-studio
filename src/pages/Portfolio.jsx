import React, { useState, useEffect, useCallback } from 'react'
import useReveal from '../hooks/useReveal'
import w1 from '../assets/images/portfolio/wedding-1.jpg'
import w2 from '../assets/images/portfolio/wedding-2.jpg'
import w3 from '../assets/images/portfolio/wedding-3.jpg'
import w4 from '../assets/images/portfolio/wedding-4.jpg'
import w5 from '../assets/images/portfolio/wedding-5.jpg'
import p1 from '../assets/images/portfolio/portrait-1.jpg'
import p2 from '../assets/images/portfolio/portrait-2.jpg'
import p3 from '../assets/images/portfolio/portrait-3.jpg'
import e1 from '../assets/images/portfolio/event-1.jpg'
import e2 from '../assets/images/portfolio/event-2.jpg'
import e3 from '../assets/images/portfolio/event-3.jpg'
import e4 from '../assets/images/portfolio/event-4.jpg'

const categories = ['All', 'Wedding', 'Portrait', 'Event', 'Commercial']

const photos = [
  { id: 1, category: 'Wedding', img: w1, aspect: 'aspect-[3/4]' },
  { id: 2, category: 'Portrait', img: p1, aspect: 'aspect-square' },
  { id: 3, category: 'Event', img: e1, aspect: 'aspect-[4/3]' },
  { id: 4, category: 'Commercial', img: e2, aspect: 'aspect-[3/4]' },
  { id: 5, category: 'Wedding', img: w2, aspect: 'aspect-square' },
  { id: 6, category: 'Portrait', img: p2, aspect: 'aspect-[4/3]' },
  { id: 7, category: 'Event', img: e3, aspect: 'aspect-[3/4]' },
  { id: 8, category: 'Commercial', img: e4, aspect: 'aspect-square' },
  { id: 9, category: 'Wedding', img: w3, aspect: 'aspect-[4/3]' },
  { id: 10, category: 'Portrait', img: p3, aspect: 'aspect-[3/4]' },
  { id: 11, category: 'Event', img: w4, aspect: 'aspect-square' },
  { id: 12, category: 'Commercial', img: w5, aspect: 'aspect-[4/3]' },
]

function Portfolio() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = active === 'All' ? photos : photos.filter((p) => p.category === active)

  const headerRef = useReveal()
  const filterRef = useReveal()
  const galleryRef = useReveal()

  const navigateLightbox = useCallback((dir) => {
    if (!lightbox) return
    const idx = filtered.findIndex((p) => p.id === lightbox.id)
    const next = (idx + dir + filtered.length) % filtered.length
    setLightbox(filtered[next])
  }, [lightbox, filtered])

  useEffect(() => {
    if (!lightbox) return
    const handler = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') navigateLightbox(1)
      if (e.key === 'ArrowLeft') navigateLightbox(-1)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox, navigateLightbox])

  return (
    <main className='mx-auto max-w-7xl px-6 py-16 lg:px-8'>
      {/* Header */}
      <div ref={headerRef} className='reveal reveal-fade-up mb-14 max-w-2xl'>
        <p className='text-xs font-semibold uppercase tracking-[0.5em] text-amber-400/80'>
          Portfolio
        </p>
        <h1 className='mt-4 text-4xl text-white sm:text-5xl lg:text-6xl'>
          Our <span className='italic'>Photography</span>
        </h1>
        <p className='mt-5 text-lg leading-relaxed text-white/50 sm:text-xl'>
          Browse through our curated collection across different photography styles.
        </p>
      </div>

      {/* Category filter */}
      <div ref={filterRef} className='reveal reveal-fade-up mb-10 flex flex-wrap gap-3'>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
              active === cat
                ? 'bg-amber-400 text-black'
                : 'border border-white/15 text-white/60 hover:border-white/30 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery grid (masonry-like with columns) */}
      <div ref={galleryRef} className='reveal reveal-fade-up columns-1 gap-4 sm:columns-2 lg:columns-3'>
        {filtered.map((photo) => (
          <div
            key={photo.id}
            className='group relative mb-4 cursor-pointer overflow-hidden rounded-2xl break-inside-avoid'
            onClick={() => setLightbox(photo)}
          >
            <div
              className={`${photo.aspect} w-full overflow-hidden transition-transform duration-700 group-hover:scale-105`}
            >
              <img src={photo.img} alt={`${photo.category} photography`} loading='lazy' className='h-full w-full object-cover' />
            </div>
            {/* Hover overlay */}
            <div className='absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100'>
              <div className='p-5'>
                <p className='text-xs uppercase tracking-[0.25em] text-amber-400'>
                  {photo.category}
                </p>
                <p className='mt-1 text-sm font-medium text-white'>
                  {photo.category} Photography
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className='lightbox-enter fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm'
          onClick={() => setLightbox(null)}
        >
          <div className='lightbox-content relative max-h-[85vh] max-w-4xl w-full mx-6' onClick={(e) => e.stopPropagation()}>
            <div className={`${lightbox.aspect} w-full overflow-hidden rounded-2xl`}>
              <img src={lightbox.img} alt={`${lightbox.category} photography`} className='h-full w-full object-cover' />
            </div>
            <div className='mt-4 text-center'>
              <p className='text-xs uppercase tracking-[0.25em] text-amber-400'>{lightbox.category}</p>
              <p className='mt-1 text-white/60'>{lightbox.category} Photography</p>
              <p className='mt-2 text-xs text-white/30'>Use ← → arrows to navigate · ESC to close</p>
            </div>
          </div>
          {/* Nav arrows */}
          <button
            className='absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white/70 backdrop-blur-sm transition hover:bg-white/20 hover:text-white'
            onClick={(e) => { e.stopPropagation(); navigateLightbox(-1) }}
            aria-label='Previous photo'
          >
            <svg className='h-6 w-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
            </svg>
          </button>
          <button
            className='absolute right-16 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white/70 backdrop-blur-sm transition hover:bg-white/20 hover:text-white'
            onClick={(e) => { e.stopPropagation(); navigateLightbox(1) }}
            aria-label='Next photo'
          >
            <svg className='h-6 w-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5l7 7-7 7' />
            </svg>
          </button>
          <button
            className='absolute right-6 top-6 text-white/60 transition hover:text-white'
            onClick={() => setLightbox(null)}
            aria-label='Close lightbox'
          >
            <svg className='h-8 w-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
            </svg>
          </button>
        </div>
      )}
    </main>
  )
}

export default Portfolio
