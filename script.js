const moon = document.getElementById('moon');
const message = document.getElementById('message');

// Revelar mensaje al hacer clic en la luna
moon.addEventListener('click', () => {
  message.style.opacity = 1;
});

// Generar estrellas aleatorias
const numStars = 80; // más estrellas para efecto mágico
for (let i = 0; i < numStars; i++) {
  const star = document.createElement('div');
  star.className = 'star';
  const size = Math.random() * 3 + 1;
  star.style.width = size + 'px';
  star.style.height = size + 'px';
  star.style.top = Math.random() * window.innerHeight + 'px';
  star.style.left = Math.random() * window.innerWidth + 'px';
  star.style.animationDuration = (Math.random() * 3 + 2) + 's, ' + (Math.random() * 4 + 3) + 's';
  document.body.appendChild(star);
}