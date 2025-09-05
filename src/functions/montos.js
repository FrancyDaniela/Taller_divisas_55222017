export let exchangeMontos = JSON.parse(localStorage.getItem('exchangeRates')) || {
  USD: 1,
  EUR: 0.85,
  COP: 4000
};

export function updateMonto(currency, newRate) {
  exchangeMontos[currency] = newMonto;
  localStorage.setItem('exchangeMontos', JSON.stringify(exchangeMontos));
}

export function deleteMonto(currency) {
  delete exchangeMontos[currency];
  localStorage.setItem('exchangeMontos', JSON.stringify(exchangeMontos));
}
