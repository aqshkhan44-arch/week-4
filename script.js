const btn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
}
btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });

document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  const status = document.getElementById('status');
  const filled = [...form.querySelectorAll('input, textarea')].every(f => f.value.trim());
  if (!filled) status.textContent = 'Please fill in all fields.';
  else if (!form.email.validity.valid) status.textContent = 'Please enter a valid email.';
  else status.textContent = 'Looks good! (Demo only, nothing was sent.)';
});

document.getElementById('year').textContent = new Date().getFullYear();
