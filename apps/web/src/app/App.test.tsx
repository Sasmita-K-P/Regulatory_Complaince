import { render, screen } from '@testing-library/react'

import { AppProviders } from '../providers/AppProviders'
import { AppRouter } from '../routes/AppRouter'

describe('App shell', () => {
  it('renders milestone dashboard skeleton', () => {
    render(
      <AppProviders>
        <AppRouter />
      </AppProviders>
    )

    expect(screen.getByText('Compliance Platform')).toBeInTheDocument()
    expect(screen.getByText('Milestone v0.1')).toBeInTheDocument()
  })
})
