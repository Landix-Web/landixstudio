const observerOptions = {
    threshold: 0.1
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
        }
    });
}, observerOptions);
document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    observer.observe(el);
});
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax-bg');
    parallaxElements.forEach(bg => {
        bg.style.backgroundPositionY = (scrolled * 0.1) + 'px';
    });
});