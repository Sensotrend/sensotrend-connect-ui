import React from 'react';
import { render } from '@testing-library/react';

import App from './App';

test('renders welcome as the defaul route', () => {
  const { getByText } = render(<App />);
  const headingElement = getByText(/Tervetuloa/i);
  expect(headingElement).toBeInTheDocument();
});
