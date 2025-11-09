const headings = document.querySelectorAll('h3');

headings.forEach(h3 => {
  h3.addEventListener('click', () => {
    const confirmHide = confirm('Apakah Anda ingin menyembunyikan konten ini?');
    const next = h3.nextElementSibling;
    if (confirmHide && next) {
      next.style.display = 'none';
    }
  });
});

const modeBtn = document.getElementById('modeBtn');
const body = document.body;

modeBtn.addEventListener('click', () => {
  if (body.classList.contains('rapi')) {
    body.classList.replace('rapi', 'berantakan');
    modeBtn.textContent = 'Ganti ke Mode Rapi';
  } else {
    body.classList.replace('berantakan', 'rapi');
    modeBtn.textContent = 'Ganti ke Mode Berantakan';
  }
});