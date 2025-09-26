let currentSlide = 0;

function showSlide(index) {
  const slides = document.querySelectorAll('.slide');
  if (index >= slides.length) {
    currentSlide = 0;
  } else if (index < 0) {
    currentSlide = slides.length - 1;
  } else {
    currentSlide = index;
  }

  slides.forEach((slide, i) => {
    slide.style.display = i === currentSlide ? 'block' : 'none';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  showSlide(currentSlide);
  // 3秒ごとに自動で次のスライドへ
  setInterval(() => {
    moveSlide(1);
  }, 3000);
});

function moveSlide(n) {
  showSlide(currentSlide + n);
}
function toggleMenu() {
      document.querySelector('.menu-list').classList.toggle('show');
    }
