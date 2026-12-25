const nav = document.querySelector('#nav');
const toggle = document.querySelector('#toggle');
function showNav(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
}
toggle.onclick = () => showNav(!nav.classList.contains('open'));
nav.onclick = () => showNav(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showNav(false);
    toggle.focus();
  }
});

const clock = document.querySelector('time');
if (clock) {
  const format = new Intl.DateTimeFormat('uz-UZ', {
    timeZone: 'Asia/Tashkent', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  const tick = () => clock.textContent = format.format(new Date());
  tick();
  setInterval(tick, 10000);
}

const search = document.querySelector('#search');
if (search) {
  const buttons = [...document.querySelectorAll('.filters button')];
  const products = [...document.querySelectorAll('.drink-group')];
  const category = Number(new URLSearchParams(location.search).get('tur'));
  let selected = buttons[category] ? category : 0;
  function refresh() {
    const normalize = text => text.toLowerCase().replace(/[‘’ʻʼ']/g, "");
    const query = normalize(search.value.trim());
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === selected)));
    products.forEach(group => {
      const match = normalize(group.querySelector('h2').textContent).includes(query);
      const rows = [...group.querySelectorAll('tbody tr')];
      rows.forEach(row => {
        row.hidden = !match && !normalize(row.textContent).includes(query);
      });
      group.hidden = (selected !== 0 && Number(group.dataset.type) !== selected)
        || rows.every(row => row.hidden);
    });
    document.querySelector('output').textContent = products.every(item => item.hidden)
      ? translate('Bu bo‘limda topilmadi. Boshqa nom yoki bo‘limni tanlang.') : '';
  }
  buttons.forEach((button, i) => button.onclick = () => {
    selected = i;
    refresh();
  });
  search.oninput = refresh;
  refresh();
}


// Winter snowfall follows the café's local calendar.
function isWinter(month) {
  return [12, 1, 2].includes(month);
}

const localMonth = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Tashkent', month: 'numeric'
});

function updateSnow() {
  const existing = document.querySelector('.snowfall');
  if (!isWinter(Number(localMonth.format(new Date())))) {
    existing?.remove();
    return;
  }
  if (existing) return;

  const layer = document.createElement('div');
  layer.className = 'snowfall';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 44; i++) {
    const flake = document.createElement('span');
    flake.textContent = i % 3 === 0 ? '❅' : '❄';
    const duration = 10 + Math.random() * 14;
    flake.style.left = Math.random() * 100 + '%';
    flake.style.fontSize = 9 + Math.random() * 14 + 'px';
    flake.style.opacity = 0.28 + Math.random() * 0.52;
    flake.style.animationDuration = duration + 's';
    flake.style.animationDelay = -Math.random() * duration + 's';
    flake.style.setProperty('--drift', (Math.random() - 0.5) * 110 + 'px');
    layer.append(flake);
  }
  document.body.append(layer);
}
updateSnow();
setInterval(updateSnow, 60000);
document.addEventListener('visibilitychange', updateSnow);


if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll('main > section:not(:first-child), .drink-group').forEach(block => {
    if (block.getBoundingClientRect().top >= window.innerHeight) reveal.observe(block);
  });
}
