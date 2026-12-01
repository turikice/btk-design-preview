const buttons = [...document.querySelectorAll('.choice button')];
const firstImage = document.getElementById('service-image');
const photoPanel = firstImage.parentElement;
const photos = new Map([[buttons[0], firstImage]]);
let selectedButton = buttons[0];
firstImage.classList.add('is-visible');

function getPhoto(button) {
  if (!photos.has(button)) {
    const image = new Image();
    image.alt = button.querySelector('strong').textContent;
    image.setAttribute('aria-hidden', 'true');
    image.src = 'assets/design/' + button.dataset.photo;
    photoPanel.append(image);
    photos.set(button, image);
  }
  return photos.get(button);
}

async function selectService(button) {
  if (button === selectedButton) return;
  selectedButton = button;
  for (const item of buttons) {
    const selected = item === button;
    item.setAttribute('aria-expanded', String(selected));
    const detail = document.getElementById(item.getAttribute('aria-controls'));
    detail.setAttribute('aria-hidden', String(!selected));
  }

  const target = getPhoto(button);
  try {
    await target.decode();
  } catch {
    return;
  }
  if (selectedButton !== button) return;
  for (const image of photos.values()) {
    image.classList.toggle('is-visible', image === target);
    image.setAttribute('aria-hidden', String(image !== target));
  }
}

for (const button of buttons) {
  button.closest('.choice').addEventListener('pointermove', event => {
    if (event.pointerType !== 'touch') selectService(button);
  });
  button.addEventListener('focus', () => selectService(button));
  button.addEventListener('click', () => selectService(button));
}
