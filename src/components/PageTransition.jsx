import { Fragment } from 'react'
import { useLocation } from 'react-router-dom'

export default function PageTransition({ children }) {
  const { pathname } = useLocation()

  return (
    <Fragment key={pathname}>
      <div
        aria-hidden='true'
        className='page-overlay page-overlay-out'
      />
      <div className='page-content page-content-enter'>
        {children}
      </div>
    </Fragment>
  )
}
