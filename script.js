const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('mainNav');
menuBtn?.addEventListener('click', () => nav.classList.toggle('open'));

const plan = document.getElementById('planLectura');
const muestras = [
  ['Lunes', 'Génesis 1', 'Mateo 1'],
  ['Martes', 'Génesis 2', 'Mateo 2'],
  ['Miércoles', 'Génesis 3', 'Mateo 3'],
  ['Jueves', 'Génesis 4', 'Mateo 4'],
  ['Viernes', 'Génesis 5', 'Mateo 5'],
  ['Sábado', 'Génesis 6', 'Mateo 6'],
  ['Domingo', 'Génesis 7', 'Mateo 7']
];

muestras.forEach(([dia, at, nt]) => {
  const item = document.createElement('div');
  item.className = 'plan-item';
  item.innerHTML = `<strong>${dia}</strong><br>AT: ${at}<br>NT: ${nt}`;
  plan?.appendChild(item);
});
