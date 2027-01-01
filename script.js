const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const gallery = document.querySelector('.project-gallery');
if (gallery) {
    const slides = [...gallery.querySelectorAll('.slide')];
    const dots = [...gallery.querySelectorAll('.dot')];
    const counter = document.getElementById('slide-count');
    const status = document.getElementById('gallery-status');
    let activeIndex = 0;

    function showSlide(index) {
        activeIndex = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => { slide.hidden = i !== activeIndex; });
        dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === activeIndex)));
        counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
        status.textContent = `${slides[activeIndex].querySelector('figcaption').textContent}, screenshot ${activeIndex + 1} of ${slides.length}`;
    }

    dots.forEach(dot => dot.addEventListener('click', () => showSlide(Number(dot.dataset.slide))));
    gallery.querySelector('.prev-btn').addEventListener('click', () => showSlide(activeIndex - 1));
    gallery.querySelector('.next-btn').addEventListener('click', () => showSlide(activeIndex + 1));
    gallery.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            showSlide(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
        }
    });
}
