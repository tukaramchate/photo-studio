import { useEffect, useRef } from 'react'

/**
 * Attaches an IntersectionObserver to a ref element.
 * When visible, adds the "revealed" class to trigger CSS animations.
 *
 * @param {object}  options
 * @param {number}  options.threshold  - visibility ratio to trigger (default 0.15)
 * @param {string}  options.rootMargin - observer root margin (default "0px 0px -40px 0px")
 * @param {boolean} options.once       - animate only once (default true)
 */
export default function useReveal({ threshold = 0.15, rootMargin = '0px 0px -40px 0px', once = true } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed')
          // Also reveal children that have .reveal
          el.querySelectorAll('.reveal').forEach((child) => child.classList.add('revealed'))
          if (once) observer.unobserve(el)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return ref
}
