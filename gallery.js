const spots = [...document.querySelectorAll('#spots article')];
const controls = document.querySelector('.controls');
const cover = document.querySelector('#cover');
const number = n => String(n).padStart(2, '0');
let index = 0;

function showSlide(step) {
  index = (index + step + spots.length) % spots.length;
  const spot = spots[index];
  const image = spot.querySelector('img');
  cover.src = image.src;
  cover.alt = image.alt;
  document.querySelector('#place').textContent = spot.querySelector('h3').textContent;
  document.querySelector('#current').textContent = number(index + 1);
  controls.style.setProperty('--progress', (index + 1) / spots.length);
}

if (spots.length > 1) {
  document.querySelector('#total').textContent = number(spots.length);
  const [previous, next] = controls.querySelectorAll('button');
  previous.onclick = () => showSlide(-1);
  next.onclick = () => showSlide(1);
  showSlide(0);
  controls.hidden = false;
}
