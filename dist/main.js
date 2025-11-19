import { fetchPosts } from './modules/api.js';
import { initModal } from './modules/modal.js';
import { initScroll } from './modules/scroll.js';
document.addEventListener('DOMContentLoaded', () => {
    fetchPosts();
    initModal();
    initScroll();
});
