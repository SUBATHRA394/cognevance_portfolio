const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const toggle = $('#toggle'), menu = $('#menu');
const setMenu = open => { menu.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); };
toggle.onclick = () => setMenu(!menu.classList.contains('open'));
menu.onclick = e => { if (e.target.matches('a')) setMenu(false); };

// highlight the current section in the menu
const spy = new IntersectionObserver(list => list.forEach(x => {
  if (x.isIntersecting) $$('nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + x.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('section').forEach(s => spy.observe(s));

// skill tabs
$$('.tabs button').forEach(b => b.onclick = () => {
  $$('.tabs button').forEach(x => x.classList.toggle('on', x === b));
  $('#skill').textContent = b.dataset.s;
});

// 90-day donation gap demo
$('#last').oninput = e => {
  if (!e.target.value) return;
  const days = Math.floor((Date.now() - new Date(e.target.value + 'T00:00')) / 864e5);
  $('#result').textContent = days < 0 ? 'Choose today or an earlier date.'
    : days >= 90 ? `${days} days since donating. The 90-day gap is complete.`
    : `${90 - days} more days to complete the 90-day gap.`;
};
