import { expect, test } from 'vitest';
import { checks, depositCap, installments, rentLimit, verdict, type Offer } from './rules';

const fair: Offer = {
  id: 'x', place: 'Berlin', start: '2027-02-01',
  size: 60, coldRent: 69000, service: 18000, localRent: 1050, firstRented: '1998-05-01',
  deposit: 207000, agentFee: 0, agentHiredBy: 'landlord', iban: 'DE89 3704 0044 0532 0130 00',
  payBeforeViewing: false, keyByPost: false, depositBeforeContract: false, messengerOnly: false
};

test('the deposit is capped at three cold rents', () => {
  expect(depositCap(80000)).toBe(240000);
});

test('three equal parts, one per month', () => {
  const parts = installments(207000, '2027-02-01');
  expect(parts.map(part => part.amount)).toEqual([69000, 69000, 69000]);
  expect(parts[2].date.getMonth()).toBe(3);
  expect(installments(100000, '2027-02-01').map(part => part.amount)).toEqual([33333, 33333, 33334]);
  expect(installments(100000, '2027-01-31').map(part => part.date.getDate())).toEqual([31, 28, 31]);
});

test('rent control does not cover flats first rented after October 2014', () => {
  expect(rentLimit(fair)).toBe(69300);
  expect(rentLimit({ ...fair, firstRented: '2016-03-01' })).toBeNull();
});

test('a fair offer has nothing to flag', () => {
  expect(checks(fair)).toEqual([]);
  expect(verdict(checks(fair))).toBe('ok');
});

test('money before a viewing is a stop', () => {
  const scam = { ...fair, coldRent: 30000, deposit: 90000, payBeforeViewing: true, keyByPost: true, iban: 'GB33 BUKB 2020 1555 5555 55' };
  const ids = checks(scam).map(item => item.id);
  expect(ids).toEqual(['payBeforeViewing', 'keyByPost', 'foreignAccount', 'tooCheap']);
  expect(verdict(checks(scam))).toBe('stop');
});

test('too high a deposit, rent and agent fee are things to check', () => {
  const steep = { ...fair, coldRent: 85000, deposit: 340000, agentFee: 150000 };
  expect(checks(steep).map(item => item.id)).toEqual(['depositTooHigh', 'agentFee', 'rentTooHigh']);
  expect(verdict(checks(steep))).toBe('check');
});
