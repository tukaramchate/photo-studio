import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import BackToTop from './BackToTop'
import Footer from './Footer'
import Navbar from './Navbar'
import PageTransition from './PageTransition'
import ScrollToTop from './ScrollToTop'
import usePageTitle from '../hooks/usePageTitle'

function SiteLayout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  usePageTitle()

  return (
    <div className='grain min-h-screen bg-neutral-950 text-white'>
      <ScrollToTop />
      <Navbar />
      <div className={isHome ? '' : 'pt-20'}>
        <PageTransition>
          <Outlet />
        </PageTransition>
      </div>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default SiteLayout