const cover = document.querySelector('.cover');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function finishEntrance() {
  cover.classList.remove('cover-enter');
  cover.removeEventListener('animationend', onAnimationEnd);
  reducedMotion.removeEventListener('change', finishEntrance);
  window.removeEventListener('hashchange', finishEntrance);
}

function onAnimationEnd(event) {
  if (event.animationName === 'cover-approach') finishEntrance();
}

if (!reducedMotion.matches && !cover.closest('[hidden]')) {
  cover.classList.add('cover-enter');
  cover.addEventListener('animationend', onAnimationEnd);
  reducedMotion.addEventListener('change', finishEntrance);
  window.addEventListener('hashchange', finishEntrance);
}

const photo = cover.querySelector('.cover-photo');
const parallax = window.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');

function centerPhoto() {
  photo.style.removeProperty('--pan-x');
  photo.style.removeProperty('--pan-y');
}

function panPhoto(event) {
  if (event.pointerType !== 'mouse') return centerPhoto();
  const rect = cover.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  if (!rect.width || !rect.height || x < 0 || y < 0 || x > rect.width || y > rect.height) {
    return centerPhoto();
  }
  photo.style.setProperty('--pan-x', (0.5 - x / rect.width) * 1.8 + '%');
  photo.style.setProperty('--pan-y', (0.5 - y / rect.height) * 1.8 + '%');
}

function configureParallax() {
  centerPhoto();
  if (parallax.matches) window.addEventListener('pointermove', panPhoto);
  else window.removeEventListener('pointermove', panPhoto);
}

configureParallax();
parallax.addEventListener('change', configureParallax);
document.documentElement.addEventListener('pointerleave', centerPhoto);
window.addEventListener('blur', centerPhoto);
window.addEventListener('hashchange', centerPhoto);
