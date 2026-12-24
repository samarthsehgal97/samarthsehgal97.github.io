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

// Leadership stack: show one layer at a time. Without JavaScript, every layer is listed.
const stack = document.getElementById('stack');
const pick = name => {
  stack.querySelectorAll('g').forEach(g => g.classList.toggle('on', g.dataset.layer === name));
  stack.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.layer === name));
  stack.querySelectorAll('.layer').forEach(l => l.classList.toggle('on', l.id === `layer-${name}`));
};
stack.classList.add('js');
stack.addEventListener('click', event => {
  const layer = event.target.closest('[data-layer]');
  if (layer) pick(layer.dataset.layer);
});
pick('people');

// Mark the current section in the menu.
const links = [...document.querySelectorAll('.nav li a')];
const seen = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
  const link = links.find(a => a.hash === `#${target.id}`);
  if (isIntersecting) link.setAttribute('aria-current', 'true');
  else link.removeAttribute('aria-current');
}), { rootMargin: '-35% 0px -64% 0px' });
links.forEach(a => seen.observe(document.querySelector(a.hash)));
