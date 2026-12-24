// Keep the "now" end of the career timeline current. Months are counted from January 2020.
const today = new Date();
const now = (today.getFullYear() - 2020) * 12 + today.getMonth() + 1;
const span = Math.max(84, Math.ceil(now / 12) * 12);
const chart = document.getElementById('chart');
chart.style.setProperty('--now', now);
chart.style.setProperty('--span', span);
for (let month = 84; month < span; month += 12) {
  const year = document.createElement('span');
  year.style.setProperty('--s', month);
  year.textContent = 2020 + month / 12;
  document.getElementById('years').append(year);
}

// The previous site installed an offline cache; remove it for returning visitors.
navigator.serviceWorker?.getRegistrations().then(regs => regs.forEach(reg => reg.unregister()));
