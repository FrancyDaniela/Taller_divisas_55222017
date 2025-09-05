//Botón para hacer la conversión de las divisas
export function createConvertButton(onClick) {
  const button = document.createElement('button');
  button.textContent = 'Convertir';
  button.addEventListener('click', onClick);
  return button;
}
