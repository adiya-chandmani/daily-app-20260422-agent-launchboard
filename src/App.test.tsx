import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the generated plan and updates when selecting another trend', () => {
    render(<App />)

    expect(screen.getByText(/Agent Launchboard/i)).toBeInTheDocument()
    expect(screen.getByText(/Generated one-day plan/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Agent-ready UI feedback and annotations/i }))

    expect(screen.getByText(/Teams want structured context/i)).toBeInTheDocument()
    expect(screen.getByText(/Launch score:/i)).toBeInTheDocument()
  })
})
