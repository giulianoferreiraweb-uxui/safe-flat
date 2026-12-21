// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { App } from './App';
import { axeViolations } from './axe';

test('a real offer with wrong terms says ask first, with each reason', () => {
  render(<App />);
  expect(screen.getByText('Ask before you sign.')).toBeInTheDocument();
  expect(screen.getByText('Deposit too high')).toBeInTheDocument();
  expect(screen.getByText('Agent fee for you')).toBeInTheDocument();
  expect(screen.getByText('Rent above the limit')).toBeInTheDocument();
});

test('the scam offer says do not pay and hides the deposit plan', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: /Prenzlauer Berg/ }));
  expect(screen.getByText('Do not pay.')).toBeInTheDocument();
  expect(screen.queryByText('Your deposit, in three parts')).not.toBeInTheDocument();
});

test('answering the questions changes the verdict', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: /Lichtenberg/ }));
  expect(screen.getByText('Nothing strange found.')).toBeInTheDocument();
  await user.click(screen.getByLabelText('Money before I have seen the flat'));
  expect(screen.getByText('Do not pay.')).toBeInTheDocument();
});

test('the deposit plan uses the legal maximum', () => {
  render(<App />);
  const plan = screen.getByRole('heading', { name: 'Your deposit, in three parts' }).parentElement!;
  expect(within(plan).getAllByText('€820')).toHaveLength(3);
  expect(within(plan).getByText(/At most €2,460/)).toBeInTheDocument();
});

test('no accessibility violations', async () => {
  const { container } = render(<App />);
  expect(await axeViolations(container)).toEqual([]);
});
