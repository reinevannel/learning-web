// ========== Promises ==========
document.getElementById('btn-promise').onclick = () => {
  const out = document.getElementById('out-promise');
  out.textContent = 'Chargement...';

  new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() > 0.2;
      success ? resolve('Données reçues avec succès !') : reject('Erreur réseau simulée');
    }, 1000);
  })
    .then(data => out.textContent = data)
    .catch(err => out.textContent = 'Erreur : ' + err);
};

// ========== async/await + Fetch ==========
document.getElementById('btn-fetch').onclick = async () => {
  const out = document.getElementById('out-fetch');
  out.textContent = 'Récupération en cours...';

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    out.innerHTML = `<strong>${data.title}</strong><br><span class="text-sm">${data.body}</span>`;
  } catch (error) {
    out.textContent = 'Erreur : ' + error.message;
  }
};
