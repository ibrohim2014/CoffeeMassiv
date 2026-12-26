const gallery = document.querySelector('.cafe-gallery');
const slides = [...gallery.querySelectorAll('img')];
let current = 0;
const progress = document.createElement('div');
progress.className = 'gallery-progress';
progress.setAttribute('aria-hidden', 'true');
const bars = slides.map(() => {
  const track = document.createElement('span');
  const fill = document.createElement('span');
  track.append(fill);
  progress.append(track);
  return fill;
});
gallery.append(progress);
let timer;

function advance() {
  const next = slides.findIndex((_, offset) => {
    const image = slides[(current + offset + 1) % slides.length];
    return image.complete && image.naturalWidth > 0;
  });
  if (next < 0) return;
  slides[current].classList.remove('current');
  slides[current].setAttribute('aria-hidden', 'true');
  current = (current + next + 1) % slides.length;
  slides[current].classList.add('current');
  slides[current].removeAttribute('aria-hidden');
}

function startSlide() {
  bars.forEach((bar, i) => {
    bar.style.transform = i < current ? 'scaleX(1)' : 'scaleX(0)';
  });
  timer = bars[current].animate(
    [{transform:'scaleX(0)'}, {transform:'scaleX(1)'}],
    {duration:5000, easing:'linear'}
  );
  timer.onfinish = () => {
    advance();
    startSlide();
  };
  if (document.hidden) timer.pause();
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) timer.pause();
  else timer.play();
});
startSlide();
