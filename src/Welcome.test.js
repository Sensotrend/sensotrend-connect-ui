import React from 'react';
import { render } from '@testing-library/react';
import Welcome from './Welcome';

test('renders welcome', () => {
  const { getByText } = render(<Welcome />);
  const headingElement = getByText(/Tervetuloa/i);
  expect(headingElement).toBeInTheDocument();
});
