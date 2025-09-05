import { renderConversorPage } from './pages/conversorPage.js';
import { renderGestorPage } from './pages/gestorPage.js';

const app = document.getElementById('app');
const configBtn = document.getElementById('configBtn');

configBtn.addEventListener('click', () => {
  app.innerHTML = '';
  app.appendChild(renderGestorPage());
});

window.addEventListener('DOMContentLoaded', () => {
  app.appendChild(renderConversorPage());
});
