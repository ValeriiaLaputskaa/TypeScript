export function initScroll() {
    const scrollBox = document.getElementById('scroll-animation-box');
    window.addEventListener('scroll', () => {
        if (scrollBox) {
            const scrollPosition = window.scrollY;
            if (scrollPosition > 300) {
                scrollBox.classList.add('is-visible');
            }
            else {
                scrollBox.classList.remove('is-visible');
            }
        }
    });
}
