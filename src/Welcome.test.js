import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import Welcome from './Welcome';
import './i18nForTests';

test('renders welcome', () => {
  const { getByText } = render(
    <MemoryRouter>
      <Welcome />
    </MemoryRouter>,
  );
  const headingElement = getByText(/Welcome!/i);
  expect(headingElement).toBeInTheDocument();
});
