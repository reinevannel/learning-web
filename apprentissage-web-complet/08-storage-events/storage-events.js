// ========== localStorage ==========
const lsInput = document.getElementById('ls-input');
const lsOut = document.getElementById('ls-out');

document.getElementById('ls-save').onclick = () => {
  localStorage.setItem('note', lsInput.value);
  loadNote();
};
document.getElementById('ls-load').onclick = loadNote;
document.getElementById('ls-clear').onclick = () => {
  localStorage.removeItem('note');
  loadNote();
};

function loadNote() {
  lsOut.textContent = localStorage.getItem('note') || '(vide)';
}
loadNote();

// ========== Événements ==========
const zone = document.getElementById('zone');
const logEl = document.getElementById('log');

function log(msg) {
  const time = new Date().toLocaleTimeString();
  logEl.innerHTML = `<div>[${time}] ${msg}</div>` + logEl.innerHTML;
}

zone.addEventListener('click', (e) => log(`Clic (${e.clientX}, ${e.clientY})`));
zone.addEventListener('mouseenter', () => log('Souris entrée'));
zone.addEventListener('mouseleave', () => log('Souris sortie'));
zone.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  log('Clic droit bloqué');
});

// Délégation d'événements (sur le document)
document.addEventListener('click', (e) => {
  if (e.target.closest('#zone')) {
    log('Délégation détectée');
  }
});
