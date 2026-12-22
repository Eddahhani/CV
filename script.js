const root = document.documentElement;
const themeBtn = document.getElementById('theme');

function setTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light';
  themeBtn.textContent = dark ? 'Notebook' : 'Chalkboard';
}
let saved;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
themeBtn.onclick = () => {
  const dark = root.dataset.theme !== 'dark';
  setTheme(dark);
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
};

document.getElementById('print').onclick = () => print();

const filters = document.querySelectorAll('[data-f]');
filters.forEach(btn => btn.onclick = () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === btn));
  document.querySelectorAll('article[data-t]').forEach(a => {
    a.hidden = btn.dataset.f !== 'all' && a.dataset.t !== btn.dataset.f;
  });
});

document.getElementById('copy').onclick = async () => {
  const status = document.getElementById('status');
  try {
    await navigator.clipboard.writeText(document.querySelector('.email').textContent);
    status.textContent = 'Email copied';
  } catch (e) {
    status.textContent = 'Select the address above to copy it';
  }
};
