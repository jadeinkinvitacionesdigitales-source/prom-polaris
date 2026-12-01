const eventDate = new Date('2026-12-19T20:00:00-05:00');
const galleryUrl = 'https://drive.google.com/drive/folders/1oH25SmwTEkG-H5HlpXu9uAm3g4l6gBRA?usp=sharing';
const whatsappNumber = '';
const intro = document.querySelector('#intro');
const invite = document.querySelector('#invite');
const openButton = document.querySelector('#open');
const openingVideo = document.querySelector('#opening-video');
const music = document.querySelector('#music');
const musicToggle = document.querySelector('#music-toggle');
function updateMusicButton() {
  musicToggle.textContent = music.paused ? 'Reproducir música' : 'Pausar música';
}
music.addEventListener('play', updateMusicButton);
music.addEventListener('pause', updateMusicButton);
musicToggle.addEventListener('click', () => {
  if (music.paused) {
    music.play().catch(updateMusicButton);
  } else {
    music.pause();
  }
});
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const sections = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  }, {threshold: .15});
  invite.querySelectorAll('.panel').forEach(panel => sections.observe(panel));
}
const showInvitation = () => {
  intro.hidden = true;
  invite.hidden = false;
};
if (location.hash && document.querySelector('main').querySelector('[id="' + CSS.escape(location.hash.slice(1)) + '"]')) {
  showInvitation();
}
function finishOpening() {
  if (intro.hidden) return;
  openingVideo.pause();
  showInvitation();
  window.scrollTo(0, 0);
  document.querySelector('#title').focus({preventScroll:true});
}
openingVideo.addEventListener('ended', finishOpening);
openingVideo.addEventListener('error', () => {
  if (intro.classList.contains('playing')) finishOpening();
});
openButton.addEventListener('click', () => {
  intro.classList.add('playing');
  openButton.hidden = true;
  music.play().catch(updateMusicButton);
  openingVideo.play().catch(finishOpening);
}, {once:true});

const sky = document.querySelector('#stars');
for (let i = 0; i < 30; i += 1) {
  const star = document.createElement('span');
  star.className = 'star';
  star.textContent = i % 5 === 0 ? '✦' : '·';
  star.style.cssText = `left:${(i * 29.71 + 3) % 98}%;top:${(i * 19.37 + 2) % 96}%;--size:${9 + (i * 7) % 17}px;--period:${1.9 + i % 6 / 2}s;--delay:-${i / 3}s`;
  sky.append(star);
}

const digits = document.querySelectorAll('#count strong');
function updateCountdown() {
  const remaining = Math.max(0, Math.ceil((eventDate - Date.now()) / 1000));
  const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
  digits.forEach((digit, index) => digit.textContent = String(values[index]).padStart(2, '0'));
  return remaining;
}
if (updateCountdown()) {
  const timer = setInterval(() => { if (!updateCountdown()) clearInterval(timer); }, 1000);
}

if (galleryUrl) {
  const album = document.querySelector('#gallery-link');
  album.href = galleryUrl;
  album.hidden = false;
  const qr = document.querySelector('#qr');
  qr.src = 'qr-galeria.png';
  qr.hidden = false;
  document.querySelector('#gallery-note').textContent = 'Escanea el código con la cámara o toca el botón para abrir el álbum.';
}
const form = document.querySelector('#rsvp');
if (whatsappNumber) {
  form.querySelector('button').disabled = false;
  document.querySelector('#rsvp-note').hidden = true;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.querySelector('#name');
    if (!name.value.trim()) {
      name.setCustomValidity('Escribe tu nombre completo.');
      name.reportValidity();
      return;
    }
    const answer = new FormData(form).get('answer');
    const message = `Prom Polaris · Confirmación\nNombre: ${name.value.trim()}\nAsistencia: ${answer}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });
  document.querySelector('#name').addEventListener('input', (event) => event.target.setCustomValidity(''));
}

