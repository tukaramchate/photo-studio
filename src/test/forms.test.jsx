import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ToastProvider } from '../components/Toast'
import Booking from '../pages/Booking'
import Contact from '../pages/Contact'

function renderWithToast(ui) {
  return render(<ToastProvider>{ui}</ToastProvider>)
}

describe('Contact page QA flow', () => {
  it('shows validation errors when the form is submitted empty', async () => {
    renderWithToast(<Contact />)

    fireEvent.click(screen.getByRole('button', { name: /send message/i }))

    expect(screen.getByText('Name is required')).toBeInTheDocument()
    expect(screen.getByText('Email is required')).toBeInTheDocument()
    expect(screen.getByText('Message is required')).toBeInTheDocument()
  })

  it('submits successfully, shows feedback, and resets the form', async () => {
    renderWithToast(<Contact />)

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'QA Reviewer' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'qa@example.com' } })
    fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Audit' } })
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Please review this form flow.' } })
    fireEvent.click(screen.getByRole('button', { name: /send message/i }))

    expect(screen.getByRole('button', { name: /sending/i })).toBeDisabled()

    expect(
      await screen.findByText('Message sent! We will respond within 24 hours.', {}, { timeout: 2000 })
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveValue('')
    expect(screen.getByLabelText('Email')).toHaveValue('')
    expect(screen.getByLabelText('Subject')).toHaveValue('')
    expect(screen.getByLabelText('Message')).toHaveValue('')
  })
})

describe('Booking page QA flow', () => {
  it('shows validation errors for missing required fields', async () => {
    renderWithToast(<Booking />)

    fireEvent.click(screen.getByRole('button', { name: /submit booking request/i }))

    expect(screen.getByText('Please select a service')).toBeInTheDocument()
    expect(screen.getByText('Please choose a date')).toBeInTheDocument()
    expect(screen.getByText('Name is required')).toBeInTheDocument()
    expect(screen.getByText('Email is required')).toBeInTheDocument()
  })

  it('submits successfully and shows a toast confirmation', async () => {
    renderWithToast(<Booking />)

    fireEvent.change(screen.getByLabelText('Service Type'), { target: { value: 'Wedding Photography' } })
    fireEvent.change(screen.getByLabelText('Preferred Date'), { target: { value: '2026-04-10' } })
    fireEvent.change(screen.getByLabelText('Full Name'), { target: { value: 'QA Reviewer' } } )
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'qa@example.com' } })
    fireEvent.click(screen.getByRole('button', { name: /submit booking request/i }))

    expect(screen.getByRole('button', { name: /submitting/i })).toBeDisabled()

    expect(
      await screen.findByText(
        'Booking request submitted! We will get back to you within 24 hours.',
        {},
        { timeout: 2000 }
      )
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Service Type')).toHaveValue('')
    expect(screen.getByLabelText('Preferred Date')).toHaveValue('')
    expect(screen.getByLabelText('Full Name')).toHaveValue('')
    expect(screen.getByLabelText('Email')).toHaveValue('')
  })
})