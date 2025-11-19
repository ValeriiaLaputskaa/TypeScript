export function initModal(): void {
  const openBtn: HTMLElement | null = document.getElementById('openModalBtn');
  const modal: HTMLElement | null = document.getElementById('myModal');
  const closeBtn: HTMLElement | null = document.querySelector('#myModal .close-btn');

  openBtn?.addEventListener('click', (event: MouseEvent) => {
    if (modal) {
      modal.style.display = 'block';
    }
  });

  closeBtn?.addEventListener('click', () => {
    if (modal) {
      modal.style.display = 'none';
    }
  });
}