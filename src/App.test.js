import { render, screen } from '@testing-library/react';
import App from './App';

test('renders expense tracker header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Expense Tracker/i);
  expect(headerElement).toBeInTheDocument();
});

test('renders add new transaction form', () => {
  render(<App />);
  const addTransactionHeader = screen.getByText(/Add new transaction/i);
  expect(addTransactionHeader).toBeInTheDocument();
});
