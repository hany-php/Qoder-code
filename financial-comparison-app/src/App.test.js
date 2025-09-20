import { render, screen } from '@testing-library/react';
import App from './App';

test('renders financial comparison header', () => {
  render(<App />);
  const linkElement = screen.getByText(/Financial Comparison/i);
  expect(linkElement).toBeInTheDocument();
});
