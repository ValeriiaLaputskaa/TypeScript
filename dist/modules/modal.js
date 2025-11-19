export function initModal() {
    const openBtn = document.getElementById('openModalBtn');
    const modal = document.getElementById('myModal');
    const closeBtn = document.querySelector('#myModal .close-btn');
    openBtn === null || openBtn === void 0 ? void 0 : openBtn.addEventListener('click', (event) => {
        if (modal) {
            modal.style.display = 'block';
        }
    });
    closeBtn === null || closeBtn === void 0 ? void 0 : closeBtn.addEventListener('click', () => {
        if (modal) {
            modal.style.display = 'none';
        }
    });
}
