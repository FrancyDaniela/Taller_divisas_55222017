import {exchangeMontos, updateMonto, deleteMonto} from '../functions/montos.js';

export function renderGestorPage() {
  const container = document.createElement('div');
  container.id = 'gestorPage';

  const table = document.createElement('table');
  table.innerHTML = `
    <tr><th>Moneda</th><th>Tasa</th><th>Acciones</th></tr>
  `;

  Object.entries(exchangeMontos).forEach(([currency, rate]) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${currency}</td>
      <td><input type="number" value="${rate}" /></td>
      <td>
        <button class="save"></button>
        <button class="delete"></button>
      </td>
    `;

    row.querySelector('.save').addEventListener('click', () => {
      const newRate = parseFloat(row.querySelector('input').value);
      updateRate(currency, newRate);
    });

    row.querySelector('.delete').addEventListener('click', () => {
      deleteRate(currency);
      row.remove();
    });

    table.appendChild(row);
  });

  container.appendChild(table);
  return container;
}
