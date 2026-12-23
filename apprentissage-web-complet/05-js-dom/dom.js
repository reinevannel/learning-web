const liste = document.getElementById('liste');
let count = 0;

document.getElementById('ajouter').onclick = () => {
  count++;
  const div = document.createElement('div');
  div.className = 'p-3 bg-white rounded shadow flex justify-between';
  div.innerHTML = `<span>Élément ${count}</span><button onclick="this.parentElement.remove()" class="text-red-500">Supprimer</button>`;
  liste.appendChild(div);
};
