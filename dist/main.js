"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
function fetchPosts() {
    return __awaiter(this, void 0, void 0, function* () {
        const postsContainer = document.getElementById('posts-container');
        if (!postsContainer) {
            console.error('Не знайдено контейнер #posts-container');
            return;
        }
        try {
            const response = yield fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
            const posts = yield response.json();
            postsContainer.innerHTML = '';
            posts.forEach((post) => {
                const postElement = document.createElement('div');
                postElement.classList.add('post');
                postElement.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body}</p>
      `;
                postsContainer.appendChild(postElement);
            });
        }
        catch (error) {
            console.error('Помилка при завантаженні постів:', error);
        }
    });
}
document.addEventListener('DOMContentLoaded', fetchPosts);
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
