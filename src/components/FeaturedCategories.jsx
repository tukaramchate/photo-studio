import React from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'
import weddingImg from '../assets/images/categories/wedding.jpg'
import portraitImg from '../assets/images/categories/portrait.jpg'
import fashionImg from '../assets/images/categories/fashion.jpg'
import eventsImg from '../assets/images/categories/events.jpg'

const categories = [
  {
    title: 'Wedding',
    description: 'Timeless love stories',
    img: weddingImg,
  },
  {
    title: 'Portrait',
    description: 'Expressive & authentic',
    img: portraitImg,
  },
  {
    title: 'Fashion',
    description: 'Bold editorial looks',
    img: fashionImg,
  },
  {
    title: 'Events',
    description: 'Every moment matters',
    img: eventsImg,
  },
]

function FeaturedCategories() {
  const headRef = useReveal()
  const gridRef = useReveal()

  return (
    <section className='bg-neutral-950 py-24'>
      <div className='mx-auto max-w-7xl px-6 lg:px-8'>
        <div ref={headRef} className='reveal reveal-fade-up mb-16 max-w-xl' style={{ animationDuration: '0.8s' }}>
          <p className='text-xs font-semibold uppercase tracking-[0.5em] text-amber-400/80'>
            What We Capture
          </p>
          <h2 className='mt-4 text-4xl text-white sm:text-5xl lg:text-6xl'>
            Featured <span className='italic'>Categories</span>
          </h2>
        </div>

        <div ref={gridRef} className='reveal reveal-fade-up stagger-children grid gap-5 sm:grid-cols-2 lg:grid-cols-4' style={{ animationDuration: '0.7s' }}>
          {categories.map((cat) => (
            <Link
              key={cat.title}
              to='/portfolio'
              className='group relative flex h-80 flex-col justify-end overflow-hidden rounded-2xl p-6 card-hover'
            >
              <img src={cat.img} alt={cat.title} loading='lazy' className='absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110' />
              <div className='absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent' />
              <div className='absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-t from-amber-900/30 to-transparent' />
              <p className='text-[0.7rem] uppercase tracking-[0.35em] text-amber-400'>
                {cat.title}
              </p>
              <h3 className='mt-1.5 text-lg font-medium text-white'>{cat.description}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedCategories
