import { Post } from '../types/index.js';

export async function fetchPosts(): Promise<void> {
  const postsContainer: HTMLElement | null = document.getElementById('posts-container');

  if (!postsContainer) {
    console.error('Не знайдено контейнер #posts-container');
    return;
  }

  try {
    const response: Response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    const posts: Post[] = await response.json();

    postsContainer.innerHTML = '';

    posts.forEach((post: Post) => {
      const postElement: HTMLDivElement = document.createElement('div');
      postElement.classList.add('post');
      postElement.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body}</p>
      `;
      postsContainer.appendChild(postElement);
    });

  } catch (error) {
    console.error('Помилка при завантаженні постів:', error);
  }
}