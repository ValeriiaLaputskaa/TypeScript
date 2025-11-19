export function initScroll(): void {
  const scrollBox: HTMLElement | null = document.getElementById('scroll-animation-box');

  window.addEventListener('scroll', () => {
    if (scrollBox) {
      const scrollPosition: number = window.scrollY;
      
      if (scrollPosition > 300) { 
        scrollBox.classList.add('is-visible');
      } else {
        scrollBox.classList.remove('is-visible');
      }
    }
  });
}