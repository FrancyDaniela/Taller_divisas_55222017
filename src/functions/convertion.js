import exchangeRates, { exchangeMontos }  from './montos.js';

export function convertCurrency(amount, from, to) {
  if (!amount || amount <= 0) return 'Monto inválido';
  if (from === to) return 'Monedas iguales';

  const rateFrom = exchangeMontos[from];
  const rateTo = exchangeMontos[to];

  if (!rateFrom || !rateTo) return 'Moneda no soportada';

  const converted = (amount / rateFrom) * rateTo;
  return `${amount} ${from} = ${converted.toFixed(2)} ${to}`;
}
