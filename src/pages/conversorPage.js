import renderHeader from '../components/header.js';
import createConvertButton from '../components/buttons.js';
import convertCurrency from '../functions/convertion.js';

export function renderConversorPage() {
  const container = document.createElement('div');
  container.id = 'conversorPage';

  const amountInput = document.createElement('input');
  amountInput.type = 'number';
  amountInput.placeholder = 'Monto';

  const fromSelect = document.createElement('select');
  const toSelect = document.createElement('select');
  ['USD', 'EUR', 'COP'].forEach(currency => {
    fromSelect.innerHTML += `<option value="${currency}">${currency}</option>`;
    toSelect.innerHTML += `<option value="${currency}">${currency}</option>`;
  });

  const result = document.createElement('p');
  result.id = 'result';

  const convertBtn = createConvertButton(() => {
    const amount = parseFloat(amountInput.value);
    const from = fromSelect.value;
    const to = toSelect.value;
    const output = convertCurrency(amount, from, to);
    result.textContent = output;
  });

  container.append(
    renderHeader(),
    amountInput,
    fromSelect,
    toSelect,
    convertBtn,
    result
  );

  return container;
}