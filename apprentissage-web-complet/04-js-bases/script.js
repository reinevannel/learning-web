function demo() {
  const output = document.getElementById('output');
  output.innerHTML = '';

  // Variables
  let age = 25;
  const nom = "Alice";
  output.innerHTML += `<p>let age = ${age} | const nom = "${nom}"</p>`;

  // Fonctions
  const addition = (a, b) => a + b;
  output.innerHTML += `<p>addition(3,4) = ${addition(3,4)}</p>`;

  // Tableaux
  const fruits = ['pomme', 'banane'];
  fruits.push('kiwi');
  output.innerHTML += `<p>Tableau: ${fruits.join(', ')}</p>`;
}
