// "Try it": every chore you tick lets more light into the window.
const sheet = document.querySelector('.sheet');
if (sheet) {
  const boxes = [...sheet.querySelectorAll('input')];
  const mood = sheet.querySelector('.mood');
  const words = mood.dataset.moods.split('|');
  const light = [1, 0.7, 0.4, 0.12];
  const update = () => {
    const left = boxes.filter((box) => !box.checked).length;
    sheet.dataset.left = left;
    sheet.parentElement.style.setProperty('--lit', light[left]);
    if (mood.textContent !== words[left]) mood.textContent = words[left];
  };
  boxes.forEach((box) => box.addEventListener('change', update));
  update();
}

// The language menu closes on a click elsewhere and on Escape.
const langs = document.querySelector('.langs');
if (langs) {
  document.addEventListener('click', (event) => {
    if (!langs.contains(event.target)) langs.open = false;
  });
  langs.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !langs.open) return;
    langs.open = false;
    langs.querySelector('summary').focus();
  });
}
