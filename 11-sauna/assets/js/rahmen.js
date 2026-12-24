const menue = document.getElementById('menue');
const knopf = document.querySelector('.kopf__knopf');
if (menue && knopf) {
  knopf.addEventListener('click', () => { menue.showModal(); knopf.setAttribute('aria-expanded', 'true'); });
  menue.querySelector('.menue__zu').addEventListener('click', () => menue.close());
  menue.addEventListener('click', (e) => { if (e.target.closest('a')) menue.close(); });
  menue.addEventListener('close', () => knopf.setAttribute('aria-expanded', 'false'));
}
