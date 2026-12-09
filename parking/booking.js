(() => {
  const form = document.querySelector('#booking-form');
  const parking = form.querySelector('#booking-location');
  const parkingAddress = form.querySelector('#booking-address');
  const arrival = form.querySelector('#booking-arrival');
  const departure = form.querySelector('#booking-departure');
  const firstName = form.querySelector('#booking-first-name');
  const lastName = form.querySelector('#booking-last-name');
  const plate = form.querySelector('#booking-plate');
  const total = form.querySelector('#booking-total');
  const duration = form.querySelector('#booking-duration');
  const datePrompt = form.querySelector('[data-copy="chooseDates"]');
  const dateError = form.querySelector('#date-error');
  const message = form.querySelector('#booking-message');
  const directContact = document.querySelector('.direct-contact a');
  const whatsapp = new URL(directContact.href);
  whatsapp.search = '';

  const dailyRate = 20;
  const dayInMilliseconds = 86_400_000;
  const pragueCalendar = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Prague', year: 'numeric', month: '2-digit', day: '2-digit',
  });
  const copy = {
    ru: {
      locale: 'ru-RU',
      heading: 'Заявка на парковку в Карловых Варах',
      guest: 'Имя и фамилия',
      arrivalError: 'Выберите заезд с сегодняшнего дня.',
      departureError: 'Выберите выезд позже даты заезда.',
    },
    cs: {
      locale: 'cs-CZ',
      heading: 'Žádost o rezervaci parkování v Karlových Varech',
      guest: 'Jméno a příjmení',
      arrivalError: 'Zvolte příjezd nejdříve dnes.',
      departureError: 'Zvolte odjezd po dni příjezdu.',
    },
    en: {
      locale: 'en-GB',
      heading: 'Parking request in Karlovy Vary',
      guest: 'Full name',
      arrivalError: 'Choose today or a later arrival date.',
      departureError: 'Choose a departure date after your arrival date.',
    },
  };

  function languageCopy() {
    return copy[document.documentElement.lang] ?? copy.ru;
  }

  function label(key) {
    return document.querySelector(`[data-copy="${key}"]`).textContent;
  }

  function selectedAddress() {
    return document.getElementById(`parking-${parking.value}-address`)?.textContent ?? '';
  }

  function showAddress() {
    parkingAddress.textContent = selectedAddress();
    parkingAddress.hidden = !parkingAddress.textContent;
  }

  function euro(amount, locale) {
    return new Intl.NumberFormat(locale, {
      style: 'currency', currency: 'EUR', maximumFractionDigits: 0,
    }).format(amount);
  }

  function quote() {
    const { locale, arrivalError, departureError } = languageCopy();
    const today = pragueCalendar.format(new Date());
    arrival.min = today;
    const arrivalDay = arrival.validity.valid ? arrival.valueAsNumber : Date.parse(today);
    departure.min = new Date(arrivalDay + dayInMilliseconds).toISOString().slice(0, 10);

    const invalidArrival = arrival.value && !arrival.validity.valid;
    const invalidDeparture = departure.value && !departure.validity.valid;
    const error = invalidArrival ? arrivalError : invalidDeparture ? departureError : '';
    dateError.textContent = error;
    dateError.hidden = !error;
    arrival.setAttribute('aria-invalid', String(Boolean(invalidArrival)));
    departure.setAttribute('aria-invalid', String(Boolean(invalidDeparture)));

    const rate = euro(dailyRate, locale);
    const datesValid = arrival.validity.valid && departure.validity.valid;
    datePrompt.hidden = datesValid;
    duration.hidden = !datesValid;
    if (!datesValid) {
      total.textContent = `${rate} ${label('day')}`;
      return null;
    }

    const days = (departure.valueAsNumber - arrival.valueAsNumber) / dayInMilliseconds;
    const dayLabel = new Intl.NumberFormat(locale, { style: 'unit', unit: 'day', unitDisplay: 'long' }).format(days);
    const cost = euro(days * dailyRate, locale);
    duration.textContent = `${dayLabel} × ${rate}`;
    total.textContent = cost;
    return { dayLabel, rate, cost };
  }

  function buildMessage(estimate) {
    const { locale, heading, guest } = languageCopy();
    const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
    const fullName = `${firstName.value.trim()} ${lastName.value.trim()}`;
    return [
      heading,
      `${parking.selectedOptions[0].textContent} · ${selectedAddress()}`,
      `${label('arrival')} · ${date.format(arrival.valueAsNumber)}, ${label('arrivalTime')}`,
      `${label('checkout')} · ${date.format(departure.valueAsNumber)}, ${label('departureTime')}`,
      `${label('estimatedCost')} · ${estimate.dayLabel} × ${estimate.rate} = ${estimate.cost}`,
      `${guest} · ${fullName}`,
      `${label('plate')} · ${plate.value.trim()}`,
    ].join('\n');
  }

  for (const input of [arrival, departure]) {
    input.addEventListener('input', quote);
    input.addEventListener('change', quote);
  }
  parking.addEventListener('change', showAddress);
  document.addEventListener('site-language-change', quote);
  window.addEventListener('pageshow', () => {
    quote();
    showAddress();
  });
  form.addEventListener('submit', (event) => {
    const estimate = quote();
    if (!estimate) {
      event.preventDefault();
      form.reportValidity();
      return;
    }
    message.value = buildMessage(estimate);
  });

  for (const link of document.querySelectorAll('[data-parking-choice]')) {
    link.addEventListener('click', () => {
      parking.value = link.dataset.parkingChoice;
      showAddress();
    });
    link.hidden = false;
  }

  form.action = whatsapp.href;
  quote();
  document.querySelector('#hero-booking').href = '#booking';
  form.hidden = false;
})();
