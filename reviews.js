const reviewSlides = [...document.querySelectorAll('.review-slide')];
const reviewCount = document.querySelector('.review-count');
const reviewMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentReview = 0;

// Keep both reviews in the same grid cell so the taller one sets the height.
for (const slide of reviewSlides) {
  slide.setAttribute('aria-hidden', String(slide.hidden));
  slide.hidden = false;
}

function moveReview(slide, entering, direction) {
  const running = slide.getAnimations();
  const style = getComputedStyle(slide);
  const from = running.length
    ? { opacity: style.opacity, transform: style.transform }
    : { opacity: entering ? 0 : 1, transform: `translateX(${entering ? direction * 14 : 0}px)` };
  running.forEach(animation => animation.cancel());
  slide.setAttribute('aria-hidden', String(!entering));
  if (reviewMotion.matches) return;
  slide.animate([from, {
    opacity: entering ? 1 : 0,
    transform: `translateX(${entering ? 0 : -direction * 14}px)`
  }], { duration: entering ? 400 : 200, easing: 'ease-in-out' });
}

for (const button of document.querySelectorAll('.review-pager button')) {
  button.addEventListener('click', () => {
    const direction = Number(button.dataset.step);
    moveReview(reviewSlides[currentReview], false, direction);
    currentReview = (currentReview + direction + reviewSlides.length) % reviewSlides.length;
    moveReview(reviewSlides[currentReview], true, direction);
    reviewCount.textContent = [currentReview + 1, reviewSlides.length]
      .map(value => String(value).padStart(2, '0')).join(' / ');
  });
}

reviewMotion.addEventListener('change', () => {
  if (reviewMotion.matches) {
    reviewSlides.forEach(slide => slide.getAnimations().forEach(animation => animation.cancel()));
  }
});
