const translations = {
  cs: {
    description: 'Parkování v centru Karlových Varů za 20 € na den. Garáž a venkovní stání 5 minut pěšky od pramenů a hotelů v centru. Rezervace přes WhatsApp.',
    skip: 'Přejít na obsah',
    navigation: 'Sekce webu',
    language: 'Jazyk stránky',
    titleLead: 'Parkování v centru',
    titleCity: 'Karlových Varů',
    intro: '5 minut pěšky od pramenů a hotelů v centru.',
    price: '20 €',
    day: 'za den',
    availability: 'Počet míst je omezený. Rezervujte si místo předem.',
    reserve: 'Rezervovat',
    photoAlt: 'Historické budovy podél řeky Teplé v Karlových Varech',
    locations: 'Kde zaparkovat',
    garage: 'Garáž',
    street: 'Venkovní stání',
    twoSpaces: '2 místa',
    oneSpace: '1 místo',
    map: 'Otevřít v Mapách Google',
    garageMap: 'Garáž v Mapách Google',
    streetMap: 'Venkovní stání v Mapách Google',
    chooseGarage: 'Vybrat garáž',
    chooseStreet: 'Vybrat stání',
    entry: 'Vjezd',
    exit: 'Výjezd',
    garageEntry: 'Zavolejte obsluze, která vám otevře vrata na dálku. Klíč není k dispozici.',
    garageExit: 'Uvnitř garáže stiskněte tlačítko pro otevření vrat.',
    streetEntry: 'Stání je chráněno parkovací zábranou. Při rezervaci dostanete dálkový ovladač k jejímu sklopení.',
    temporaryExit: 'Dočasný odjezd',
    streetExit: 'Při dočasném odjezdu zvedněte zábranu ovladačem.',
    remote: 'Vrácení ovladače',
    remoteReturn: 'Při konečném odjezdu vraťte ovladač osobně pracovníkovi obsluhy.',
    rules: 'Pravidla',
    arrival: 'Příjezd',
    departure: 'Odjezd následující den',
    after: 'po',
    before: 'do',
    extraDay: 'Pokud vozidlo zůstane na místě po 12:00 v den odjezdu, automaticky se účtuje další den.',
    extension: 'Prodloužení parkování si s obsluhou domluvte předem.',
    notify: 'Při odjezdu informujte obsluhu přes WhatsApp.',
    violation: 'Porušení pravidel',
    penalty: 'Odtah nebo nasazení botičky. Pokuta 100 € plus náklady na odtah.',
    booking: 'Žádost o rezervaci',
    bookingIntro: 'Dostupnost místa potvrdíme přes WhatsApp. Po potvrzení zaplatíte bankovním převodem.',
    parkingField: 'Parkování',
    selectLocation: 'Vyberte parkování',
    checkout: 'Odjezd',
    arrivalTime: 'po 12:00',
    departureTime: 'do 12:00',
    firstName: 'Jméno',
    lastName: 'Příjmení',
    plate: 'Registrační značka',
    estimatedCost: 'Předpokládaná cena',
    chooseDates: 'Vyberte termín',
    openWhatsApp: 'Pokračovat do WhatsAppu',
    sendHint: 'Žádost se otevře v chatu. Ve WhatsAppu klepněte na Odeslat.',
    directContact: 'Napsat přímo přes WhatsApp',
    credit: 'Foto',
    message: 'Dobrý den, rád/a bych si rezervoval/a parkování v Karlových Varech.\nTermín parkování: \nRegistrační značka: ',
  },
  en: {
    description: 'Parking in central Karlovy Vary for €20 per day. Garage and outdoor spaces a 5-minute walk from the springs and central hotels. Book via WhatsApp.',
    skip: 'Skip to content',
    navigation: 'Site sections',
    language: 'Page language',
    titleLead: 'Parking in central',
    titleCity: 'Karlovy Vary',
    intro: 'A 5-minute walk from the springs and hotels in the city centre.',
    price: '€20',
    day: 'per day',
    availability: 'Spaces are limited. Book in advance.',
    reserve: 'Book parking',
    photoAlt: 'Historic buildings along the River Teplá in Karlovy Vary',
    locations: 'Where to park',
    garage: 'Garage',
    street: 'Outdoor parking',
    twoSpaces: '2 spaces',
    oneSpace: '1 space',
    map: 'Open in Google Maps',
    garageMap: 'Garage in Google Maps',
    streetMap: 'Outdoor parking in Google Maps',
    chooseGarage: 'Choose garage',
    chooseStreet: 'Choose outdoor space',
    entry: 'Entry',
    exit: 'Exit',
    garageEntry: 'Call the operator to have the gate opened remotely. No key is provided.',
    garageExit: 'Press the gate release button from inside the garage.',
    streetEntry: 'A parking barrier secures the space. You’ll receive a remote control when you book so you can lower it.',
    temporaryExit: 'Leaving temporarily',
    streetExit: 'Use the remote to raise the barrier when you leave temporarily.',
    remote: 'Returning the remote',
    remoteReturn: 'At the end of your stay, hand the remote to a member of staff in person.',
    rules: 'Parking rules',
    arrival: 'Arrival',
    departure: 'Departure the next day',
    after: 'after',
    before: 'by',
    extraDay: 'If your car is still parked after 12:00 on your departure day, an additional day is charged automatically.',
    extension: 'Arrange any extension with the operator in advance.',
    notify: 'Message the operator on WhatsApp when you leave.',
    violation: 'Parking violations',
    penalty: 'Your vehicle may be towed or wheel-clamped. A €100 fine applies, plus towing costs.',
    booking: 'Request parking',
    bookingIntro: 'We’ll confirm availability on WhatsApp. Pay by bank transfer once confirmed.',
    parkingField: 'Parking location',
    selectLocation: 'Choose a location',
    checkout: 'Departure',
    arrivalTime: 'after 12:00',
    departureTime: 'by 12:00',
    firstName: 'First name',
    lastName: 'Last name',
    plate: 'Vehicle registration number',
    estimatedCost: 'Estimated price',
    chooseDates: 'Choose your dates',
    openWhatsApp: 'Continue to WhatsApp',
    sendHint: 'Your request opens in a chat. Tap Send in WhatsApp.',
    directContact: 'Message us directly on WhatsApp',
    credit: 'Photo',
    message: 'Hello, I’d like to book parking in Karlovy Vary.\nParking dates: \nVehicle registration number: ',
  },
};

const translatable = document.querySelectorAll('[data-copy], [data-label], [data-alt]');
const fields = [...translatable].map((element) => {
  const { copy, label, alt } = element.dataset;
  const attribute = label ? 'aria-label' : alt ? 'alt' : null;
  return {
    element,
    key: copy ?? label ?? alt,
    attribute,
    original: attribute ? element.getAttribute(attribute) : element.textContent,
  };
});
const picker = document.querySelector('.language-picker');
const buttons = picker.querySelectorAll('[data-language]');
const pageTitle = document.querySelector('#page-title');
const description = document.querySelector('meta[name="description"]');
const defaultDescription = description.content;
const defaultMessage = 'Здравствуйте! Хочу забронировать парковку в Карловых Варах.\nДаты парковки: \nНомер машины: ';
const bookingLinks = document.querySelectorAll('[data-whatsapp]');
const whatsapp = bookingLinks[0].href;

function render(language) {
  const copy = translations[language];
  document.documentElement.lang = language;
  for (const { element, key, attribute, original } of fields) {
    const value = copy?.[key] ?? original;
    if (attribute) {
      element.setAttribute(attribute, value);
    } else {
      element.textContent = value;
    }
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  document.title = `${pageTitle.textContent.trim()} | Spa travel Czech`;
  description.content = copy?.description ?? defaultDescription;
  for (const link of bookingLinks) {
    link.href = `${whatsapp}?text=${encodeURIComponent(copy?.message ?? defaultMessage)}`;
  }
  document.dispatchEvent(new Event('site-language-change'));
}

function languageFromURL() {
  const language = new URLSearchParams(location.search).get('lang');
  if (language === 'cz') return 'cs';
  return Object.hasOwn(translations, language) ? language : 'ru';
}

for (const button of buttons) {
  button.addEventListener('click', () => {
    const language = button.dataset.language;
    if (document.documentElement.lang === language) return;

    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    // Some browsers restrict changing the query on a page opened from disk.
    try {
      history.pushState(null, '', url);
    } catch (error) {
      if (location.protocol !== 'file:' || error.name !== 'SecurityError') throw error;
    }
    render(language);
  });
}

window.addEventListener('popstate', () => render(languageFromURL()));
render(languageFromURL());
picker.hidden = false;
