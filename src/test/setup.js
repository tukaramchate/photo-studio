import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
})

class MockIntersectionObserver {
  constructor(callback) {
    this.callback = callback
  }

  observe(target) {
    this.callback([{ isIntersecting: true, target }])
  }

  unobserve() {}

  disconnect() {}
}

Object.defineProperty(globalThis, 'IntersectionObserver', {
  writable: true,
  value: MockIntersectionObserver,
})

Object.defineProperty(globalThis, 'requestAnimationFrame', {
  writable: true,
  value: (callback) => setTimeout(() => callback(performance.now()), 16),
})

Object.defineProperty(globalThis, 'cancelAnimationFrame', {
  writable: true,
  value: (id) => clearTimeout(id),
})