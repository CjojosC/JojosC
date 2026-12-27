(() => {
  const year = Number(new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Istanbul',
    year: 'numeric'
  }).format(new Date())) + 1;
  const target = Date.parse(String(year) + '-01-01T00:00:00+03:00');
  const ids = {
    year: 'countdownYear',
    days: 'countdownDays',
    hours: 'countdownHours',
    minutes: 'countdownMinutes',
    seconds: 'countdownSeconds',
    destination: 'countdownDestination'
  };
  const nodes = Object.fromEntries(
    Object.entries(ids).map(([key, id]) => [key, document.getElementById(id)])
  );
  if (Object.values(nodes).some(node => !node)) return;

  nodes.year.textContent = String(year);
  nodes.destination.textContent = 'İSTANBUL SAATİ · 1 OCAK ' + year + ' / 00.00';
  const pad = (value, length = 2) => String(value).padStart(length, '0');

  function updateCountdown() {
    const remaining = Math.max(0, target - Date.now());
    let seconds = Math.floor(remaining / 1000);
    const days = Math.floor(seconds / 86400);
    seconds %= 86400;
    const hours = Math.floor(seconds / 3600);
    seconds %= 3600;
    const minutes = Math.floor(seconds / 60);
    seconds %= 60;

    nodes.days.textContent = pad(days, 3);
    nodes.hours.textContent = pad(hours);
    nodes.minutes.textContent = pad(minutes);
    nodes.seconds.textContent = pad(seconds);

    if (remaining <= 0) {
      nodes.destination.textContent = 'YENİ YIL BAŞLADI';
      clearInterval(interval);
    }
  }

  updateCountdown();
  const interval = setInterval(updateCountdown, 1000);
})();