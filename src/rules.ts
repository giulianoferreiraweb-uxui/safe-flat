// Checking a flat offer in Germany before paying anything.
// Money is in cents, so the sums stay exact. The local rent is in cents per m².

export type Offer = {
  id: string;
  place: string;
  size: number;
  coldRent: number;
  service: number;
  localRent: number;
  firstRented: string;
  deposit: number;
  agentFee: number;
  agentHiredBy: 'landlord' | 'tenant';
  iban: string;
  start: string;
  payBeforeViewing: boolean;
  keyByPost: boolean;
  depositBeforeContract: boolean;
  messengerOnly: boolean;
};
export type CheckId =
  | 'payBeforeViewing' | 'keyByPost' | 'foreignAccount'
  | 'depositBeforeContract' | 'messengerOnly' | 'tooCheap' | 'depositTooHigh' | 'agentFee' | 'rentTooHigh';
export type Finding = { id: CheckId; level: 'stop' | 'warn' };
export type Verdict = 'stop' | 'check' | 'ok';

export const toDate = (date: string | Date): Date => (typeof date === 'string' && date.length === 10 ? new Date(`${date}T12:00`) : new Date(date));

// The deposit may be at most three months of cold rent (no service charges).
export const depositCap = (coldRent: number): number => coldRent * 3;

// A cash deposit can be paid in three equal parts: at the start, then with the next two rents.
// Any cent left over from the division goes into the last part.
export function installments(deposit: number, start: string): { date: Date; amount: number }[] {
  const part = Math.floor(deposit / 3);
  return [0, 1, 2].map(i => ({ date: addMonths(start, i), amount: i === 2 ? deposit - part * 2 : part }));
}

// A start on 31 January pays the next part on 28 February, not 3 March. Date.setMonth alone would roll over.
export function addMonths(date: string | Date, months: number): Date {
  const first = toDate(date);
  const end = new Date(first);
  end.setDate(1);
  end.setMonth(end.getMonth() + months);
  const last = new Date(end.getFullYear(), end.getMonth() + 1, 0).getDate();
  end.setDate(Math.min(first.getDate(), last));
  return end;
}

// Rent control: in tight markets a new contract may be at most 10% above the local comparative rent.
// Flats first rented after 1 October 2014 are not covered.
export function rentLimit({ size, localRent, firstRented }: Pick<Offer, 'size' | 'localRent' | 'firstRented'>): number | null {
  if (toDate(firstRented) > toDate('2014-10-01')) return null;
  return Math.round(size * localRent * 1.1);
}

export function checks(offer: Offer): Finding[] {
  const found: Finding[] = [];
  const add = (id: CheckId, level: Finding['level']) => found.push({ id, level });

  if (offer.payBeforeViewing) add('payBeforeViewing', 'stop');
  if (offer.keyByPost) add('keyByPost', 'stop');
  if (offer.iban && !offer.iban.replace(/\s/g, '').toUpperCase().startsWith('DE')) add('foreignAccount', 'stop');

  if (offer.depositBeforeContract) add('depositBeforeContract', 'warn');
  if (offer.messengerOnly) add('messengerOnly', 'warn');
  if (offer.coldRent / offer.size < offer.localRent * 0.6) add('tooCheap', 'warn');
  if (offer.deposit > depositCap(offer.coldRent)) add('depositTooHigh', 'warn');
  if (offer.agentFee > 0 && offer.agentHiredBy === 'landlord') add('agentFee', 'warn');

  const limit = rentLimit(offer);
  if (limit !== null && offer.coldRent > limit) add('rentTooHigh', 'warn');

  return found;
}

export function verdict(found: Finding[]): Verdict {
  if (found.some(item => item.level === 'stop')) return 'stop';
  if (found.length) return 'check';
  return 'ok';
}
