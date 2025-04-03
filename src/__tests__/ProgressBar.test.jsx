import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ProgressBar from '../components/ProgressBar.jsx'

describe('ProgressBar', () => {
  it('renders the correct percentage', () => {
    render(<ProgressBar current={50} target={100} />)
    expect(screen.getByText('50%')).toBeInTheDocument()
  })

  it('caps at 100% when current exceeds target', () => {
    render(<ProgressBar current={150} target={100} />)
    expect(screen.getByText('100%')).toBeInTheDocument()
  })
})
