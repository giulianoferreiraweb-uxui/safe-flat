type T = string | number;

const en = {
  title: 'Safe flat',
  sub: 'Check a flat offer before you pay anything',
  offers: 'Offers you are looking at',
  perMonth: 'cold rent / month',
  questions: 'What did they ask for?',
  q: {
    payBeforeViewing: 'Money before I have seen the flat',
    keyByPost: 'A deposit to send me the keys by post',
    depositBeforeContract: 'The deposit before the contract is signed',
    messengerOnly: 'They only talk on WhatsApp or by email'
  },
  stop: 'Do not pay.',
  stopWhy: 'This looks like a scam. Fake listings ask for money before a viewing and then disappear.',
  check: 'Ask before you sign.',
  checkWhy: 'The offer may be real, but some terms go against German rental law.',
  ok: 'Nothing strange found.',
  okWhy: 'Still pay only after the viewing, the signed contract and the keys.',
  found: {
    payBeforeViewing: ['Money before a viewing', 'Real landlords and agents never ask for money before you have seen the flat.'],
    keyByPost: ['Keys by post', 'A common scam: the "landlord" is abroad and sends keys after you pay. The keys never come.'],
    foreignAccount: ['Account outside Germany', 'The account does not start with DE. Do not send money abroad for a flat in Germany.'],
    depositBeforeContract: ['Deposit before the contract', 'The deposit is due when the tenancy starts, not to reserve a flat.'],
    messengerOnly: ['No phone, no office', 'Ask who placed the listing and call them. Scammers avoid calls.'],
    tooCheap: ['Much cheaper than the area', 'Far under the local rent. Search the photos and text online: copies under other names are a warning sign.'],
    depositTooHigh: ['Deposit too high', 'At most three months of cold rent. You can ask for the rest back.'],
    agentFee: ['Agent fee for you', 'Whoever hires the agent pays them. Here the landlord did, so you pay nothing.'],
    rentTooHigh: ['Rent above the limit', 'Rent control allows at most 10% above the local rent for this flat. You can challenge it after signing.']
  },
  details: 'The offer',
  size: 'Size',
  cold: 'Cold rent',
  service: 'Service charges',
  local: 'Local rent (Mietspiegel)',
  firstRented: 'First rented',
  deposit: 'Deposit asked',
  fee: 'Agent fee asked',
  iban: 'Account',
  plan: 'Your deposit, in three parts',
  planNote: (max: T) => `At most ${max}. Pay into an account in your name or the landlord's, never in cash without a receipt.`,
  folder: 'Your application folder',
  folderItems: ['Passport or ID', 'Last three payslips or a work contract', 'SCHUFA credit report', 'Letter from your last landlord that you owe no rent', 'A few lines about you'],
  none: 'None'
};

export type Words = typeof en;

const de: Words = {
  title: 'Sicher wohnen',
  sub: 'Ein Wohnungsangebot prüfen, bevor Sie etwas zahlen',
  offers: 'Angebote, die Sie ansehen',
  perMonth: 'Kaltmiete / Monat',
  questions: 'Was wurde verlangt?',
  q: {
    payBeforeViewing: 'Geld, bevor ich die Wohnung gesehen habe',
    keyByPost: 'Eine Kaution, damit die Schlüssel per Post kommen',
    depositBeforeContract: 'Die Kaution vor der Vertragsunterschrift',
    messengerOnly: 'Kontakt nur über WhatsApp oder E-Mail'
  },
  stop: 'Nicht zahlen.',
  stopWhy: 'Das sieht nach Betrug aus. Fake-Anzeigen verlangen Geld vor der Besichtigung und sind dann weg.',
  check: 'Vor der Unterschrift nachfragen.',
  checkWhy: 'Das Angebot kann echt sein, aber einige Bedingungen verstoßen gegen das Mietrecht.',
  ok: 'Nichts Auffälliges.',
  okWhy: 'Trotzdem erst nach Besichtigung, unterschriebenem Vertrag und Schlüsselübergabe zahlen.',
  found: {
    payBeforeViewing: ['Geld vor der Besichtigung', 'Seriöse Vermieter und Makler verlangen nie Geld, bevor Sie die Wohnung gesehen haben.'],
    keyByPost: ['Schlüssel per Post', 'Eine bekannte Masche: Der „Vermieter“ ist im Ausland und schickt die Schlüssel nach der Zahlung. Sie kommen nie.'],
    foreignAccount: ['Konto im Ausland', 'Das Konto beginnt nicht mit DE. Für eine Wohnung in Deutschland kein Geld ins Ausland überweisen.'],
    depositBeforeContract: ['Kaution vor dem Vertrag', 'Die Kaution ist zu Mietbeginn fällig, nicht zum Reservieren.'],
    messengerOnly: ['Kein Telefon, kein Büro', 'Fragen Sie, wer die Anzeige geschaltet hat, und rufen Sie an. Betrüger meiden Anrufe.'],
    tooCheap: ['Viel billiger als üblich', 'Weit unter der ortsüblichen Miete. Fotos und Text online suchen: Kopien unter anderen Namen sind ein Warnzeichen.'],
    depositTooHigh: ['Kaution zu hoch', 'Höchstens drei Nettokaltmieten. Den Rest können Sie zurückfordern.'],
    agentFee: ['Maklerprovision für Sie', 'Wer den Makler beauftragt, bezahlt ihn. Hier war es der Vermieter, also zahlen Sie nichts.'],
    rentTooHigh: ['Miete über der Grenze', 'Die Mietpreisbremse erlaubt höchstens 10 % über der ortsüblichen Miete. Sie können das nach der Unterschrift rügen.']
  },
  details: 'Das Angebot',
  size: 'Größe',
  cold: 'Kaltmiete',
  service: 'Nebenkosten',
  local: 'Ortsübliche Miete (Mietspiegel)',
  firstRented: 'Erstvermietung',
  deposit: 'Verlangte Kaution',
  fee: 'Verlangte Provision',
  iban: 'Konto',
  plan: 'Ihre Kaution in drei Raten',
  planNote: (max: T) => `Höchstens ${max}. Auf ein Konto auf Ihren oder den Namen des Vermieters zahlen, nie bar ohne Quittung.`,
  folder: 'Ihre Bewerbungsmappe',
  folderItems: ['Reisepass oder Ausweis', 'Die letzten drei Gehaltsabrechnungen oder der Arbeitsvertrag', 'SCHUFA-Auskunft', 'Mietschuldenfreiheitsbescheinigung', 'Ein paar Zeilen über Sie'],
  none: 'Keine'
};

export const words = { en, de };
export type Lang = keyof typeof words;
