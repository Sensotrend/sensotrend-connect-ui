import React from 'react';
import { act, render } from '@testing-library/react';

import App from './App';

let container;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
});

afterEach(() => {
  document.body.removeChild(container);
  container = null;
});

test('renders the app without crashing', () => {
  act(() => {
    render(<App />, container);
  });
});
