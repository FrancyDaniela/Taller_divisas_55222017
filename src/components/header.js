export function renderHeader() {
  const header = document.createElement('header');
  header.innerHTML = `
    <h1>Conversor de Divisas</h1>
    <button id="configBtn"> Configurar tasas</button>
  `;
  return header;
}
