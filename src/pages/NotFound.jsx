import React from 'react'
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className='flex min-h-[70vh] flex-col items-center justify-center px-6 text-center'>
      <p className='text-8xl font-bold text-amber-400/20 sm:text-[10rem] animate-[fadeUp_1s_cubic-bezier(0.16,1,0.3,1)_both]'>404</p>
      <h1 className='mt-6 text-3xl text-white sm:text-5xl animate-[fadeUp_1s_0.2s_cubic-bezier(0.16,1,0.3,1)_both]'>
        Page <span className='italic'>Not Found</span>
      </h1>
      <p className='mt-5 max-w-md text-lg text-white/50 sm:text-xl animate-[fadeUp_1s_0.4s_cubic-bezier(0.16,1,0.3,1)_both]'>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to='/'
        className='mt-10 rounded-full bg-amber-400 px-10 py-4 text-base font-semibold text-black transition-all duration-300 hover:bg-amber-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-400/20 animate-[fadeUp_1s_0.6s_cubic-bezier(0.16,1,0.3,1)_both]'
      >
        Back to Home
      </Link>
    </main>
  )
}

export default NotFound
