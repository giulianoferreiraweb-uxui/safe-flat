import { useState } from 'react';
import { checks, depositCap, installments, toDate, verdict, type Offer } from './rules';
import { words, type Lang } from './words';

type Question = 'payBeforeViewing' | 'keyByPost' | 'depositBeforeContract' | 'messengerOnly';

// Fictional offers in Berlin.
const OFFERS: Offer[] = [
  {
    id: 'a', place: 'Prenzlauer Berg', size: 62, coldRent: 36000, service: 9000, localRent: 1120, firstRented: '1996-01-01',
    deposit: 108000, agentFee: 0, agentHiredBy: 'landlord', iban: 'GB33 BUKB 2020 1555 5555 55', start: '2027-02-01',
    payBeforeViewing: true, keyByPost: true, depositBeforeContract: true, messengerOnly: true
  },
  {
    id: 'b', place: 'Neukölln', size: 58, coldRent: 82000, service: 19000, localRent: 1040, firstRented: '2001-09-01',
    deposit: 328000, agentFee: 195000, agentHiredBy: 'landlord', iban: 'DE12 1001 0010 0123 4567 89', start: '2027-02-01',
    payBeforeViewing: false, keyByPost: false, depositBeforeContract: false, messengerOnly: false
  },
  {
    id: 'c', place: 'Lichtenberg', size: 54, coldRent: 61000, service: 17000, localRent: 960, firstRented: '2019-04-01',
    deposit: 183000, agentFee: 0, agentHiredBy: 'landlord', iban: 'DE44 5001 0517 5407 3249 31', start: '2027-03-01',
    payBeforeViewing: false, keyByPost: false, depositBeforeContract: false, messengerOnly: false
  }
];

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [offers, setOffers] = useState(OFFERS);
  const [openId, setOpenId] = useState('b');

  const w = words[lang];
  const locale = lang === 'de' ? 'de-DE' : 'en-GB';
  // Whole euros without ,00; cents only when there are some.
  const money = (cents: number) => new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 }).format(cents / 100);
  const day = (date: Date) => new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(date);

  const offer = offers.find(item => item.id === openId)!;
  const found = checks(offer);
  const result = verdict(found);
  const cap = depositCap(offer.coldRent);
  const toggle = (key: Question) => setOffers(offers.map(item => (item.id === openId ? { ...item, [key]: !item[key] } : item)));

  return (
    <main className="flat-app" lang={lang}>
      <header className="top">
        <div>
          <h1>{w.title}</h1>
          <p>{w.sub}</p>
        </div>
        <div className="lang" role="group" aria-label="Language">
          {(['de', 'en'] as const).map(code => (
            <button key={code} aria-pressed={lang === code} onClick={() => setLang(code)}>{code.toUpperCase()}</button>
          ))}
        </div>
      </header>

      <h2 className="label">{w.offers}</h2>
      <ul className="offers">
        {offers.map(item => {
          const v = verdict(checks(item));
          return (
            <li key={item.id}>
              <button aria-pressed={item.id === openId} onClick={() => setOpenId(item.id)}>
                <span className={`dot ${v}`} aria-hidden="true" />
                <span className="name"><b>{item.place}</b><br />{item.size} m²</span>
                <span className="price"><b>{money(item.coldRent)}</b><br />{w.perMonth}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <section className={`result ${result}`} aria-live="polite">
        <strong>{w[result]}</strong>
        <p>{w[`${result}Why`]}</p>
      </section>

      {found.length > 0 && (
        <ul className="found">
          {found.map(item => (
            <li key={item.id} className={item.level}>
              <b>{w.found[item.id][0]}</b>
              <p>{w.found[item.id][1]}</p>
            </li>
          ))}
        </ul>
      )}

      <fieldset className="questions">
        <legend>{w.questions}</legend>
        {(Object.keys(w.q) as Question[]).map(key => (
          <label key={key}><input type="checkbox" checked={offer[key]} onChange={() => toggle(key)} />{w.q[key]}</label>
        ))}
      </fieldset>

      <section className="box">
        <h2>{w.details}</h2>
        <dl>
          <dt>{w.size}</dt><dd>{offer.size} m²</dd>
          <dt>{w.cold}</dt><dd>{money(offer.coldRent)}</dd>
          <dt>{w.service}</dt><dd>{money(offer.service)}</dd>
          <dt>{w.local}</dt><dd>{money(offer.localRent)}/m²</dd>
          <dt>{w.firstRented}</dt><dd>{day(toDate(offer.firstRented))}</dd>
          <dt>{w.deposit}</dt><dd className={offer.deposit > cap ? 'bad' : ''}>{money(offer.deposit)}</dd>
          <dt>{w.fee}</dt><dd className={offer.agentFee > 0 ? 'bad' : ''}>{offer.agentFee ? money(offer.agentFee) : w.none}</dd>
          <dt>{w.iban}</dt><dd className="mono">{offer.iban}</dd>
        </dl>
      </section>

      {result !== 'stop' && (
        <section className="box">
          <h2>{w.plan}</h2>
          <ol className="plan">
            {installments(Math.min(offer.deposit, cap), offer.start).map(part => (
              <li key={part.date.toISOString()}><span>{day(part.date)}</span><b>{money(part.amount)}</b></li>
            ))}
          </ol>
          <p className="note">{w.planNote(money(cap))}</p>
        </section>
      )}

      <section className="box">
        <h2>{w.folder}</h2>
        <ul className="folder">{w.folderItems.map(item => <li key={item}>{item}</li>)}</ul>
      </section>
    </main>
  );
}
