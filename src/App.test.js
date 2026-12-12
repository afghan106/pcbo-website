import { render, screen } from '@testing-library/react';
import App from './App';

// react-router-dom v7 cannot be resolved by the old CRA Jest version,
// so the router pieces are stubbed for this smoke test.
jest.mock('react-router-dom', () => {
  const React = require('react');
  return {
    Routes: ({ children }) => React.createElement(React.Fragment, null, children),
    Route: ({ element }) => element,
    Navigate: () => null,
    useLocation: () => ({ pathname: '/' }),
    Link: ({ to, children, ...props }) => React.createElement('a', { href: to, ...props }, children),
    NavLink: ({ to, children, className, ...props }) =>
      React.createElement('a', { href: to, className: typeof className === 'function' ? className({ isActive: false }) : className, ...props }, children),
  };
}, { virtual: true });

beforeAll(() => {
  global.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  window.scrollTo = jest.fn();
});

test('renders PCBO home heading', async () => {
  render(<App />);
  expect((await screen.findAllByText(/Empowering Afghan Communities/i)).length).toBeGreaterThan(0);
});
