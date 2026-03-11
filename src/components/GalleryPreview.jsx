import React from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'
import g1 from '../assets/images/gallery/gallery-1.jpg'
import g2 from '../assets/images/gallery/gallery-2.jpg'
import g3 from '../assets/images/gallery/gallery-3.jpg'
import g4 from '../assets/images/gallery/gallery-4.jpg'
import g5 from '../assets/images/gallery/gallery-5.jpg'

const galleryItems = [
  { id: 1, span: 'row-span-2', img: g1 },
  { id: 2, span: '', img: g2 },
  { id: 3, span: '', img: g3 },
  { id: 4, span: '', img: g4 },
  { id: 5, span: '', img: g5 },
]

function GalleryPreview() {
  const headRef = useReveal()
  const gridRef = useReveal()

  return (
    <section className='bg-neutral-950 py-24'>
      <div className='mx-auto max-w-7xl px-6 lg:px-8'>
        <div ref={headRef} className='reveal reveal-fade-up mb-14 flex flex-wrap items-end justify-between gap-6' style={{ animationDuration: '0.8s' }}>
          <div className='max-w-xl'>
            <p className='text-xs font-semibold uppercase tracking-[0.5em] text-amber-400/80'>
              Gallery
            </p>
            <h2 className='mt-4 text-4xl text-white sm:text-5xl lg:text-6xl'>
              Recent <span className='italic'>Work</span>
            </h2>
          </div>
          <Link
            to='/portfolio'
            className='text-sm font-medium text-amber-400 transition-colors hover:text-amber-300'
          >
            View All →
          </Link>
        </div>

        <div ref={gridRef} className='reveal reveal-scale-in stagger-children grid auto-rows-[200px] gap-4 sm:grid-cols-2 lg:grid-cols-3' style={{ animationDuration: '0.7s' }}>
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-2xl ${item.span} card-hover`}
            >
              <img src={item.img} alt={`Gallery ${item.id}`} loading='lazy' className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-110' />
              <div className='absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/30' />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GalleryPreview
