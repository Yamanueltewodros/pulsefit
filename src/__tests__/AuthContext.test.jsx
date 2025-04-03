import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { AuthProvider, useAuth } from '../context/AuthContext.jsx'

function Probe() {
  const { user, login } = useAuth()
  return (
    <div>
      <span>{user ? user.role : 'anonymous'}</span>
      <button onClick={() => login('coach@pulsefit-coach.com', 'secret')}>login-trainer</button>
      <button onClick={() => login('member@example.com', 'secret')}>login-client</button>
    </div>
  )
}

describe('AuthContext', () => {
  it('assigns trainer role for coach domain emails', () => {
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>
    )
    fireEvent.click(screen.getByText('login-trainer'))
    expect(screen.getByText('trainer')).toBeInTheDocument()
  })

  it('assigns client role otherwise', () => {
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>
    )
    fireEvent.click(screen.getByText('login-client'))
    expect(screen.getByText('client')).toBeInTheDocument()
  })
})
