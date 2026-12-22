import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('The #app element was not found');
}

app.innerHTML = `
  <h1>Clean Code and SOLID</h1>
  <span>Check the TypeScript console.</span>
`;
