import { render } from '@testing-library/react'
import { Button } from '../Button'

it('renders without crashing', () => {
  const { getByText } = render(<Button>Test</Button>)
  expect(getByText('Test')).toBeDefined()
})
