import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const titles = {
  '/': 'LensCraft — Professional Photography Studio',
  '/portfolio': 'Portfolio — LensCraft',
  '/services': 'Services — LensCraft',
  '/booking': 'Book a Shoot — LensCraft',
  '/about': 'About — LensCraft',
  '/contact': 'Contact — LensCraft',
}

export default function usePageTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = titles[pathname] || 'LensCraft — Photography Studio'
  }, [pathname])
}
