interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
async function fetchPosts(): Promise<void> {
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

document.addEventListener('DOMContentLoaded', fetchPosts);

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