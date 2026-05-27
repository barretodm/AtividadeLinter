const dataInicio = '2024-01-01';
const dataFim = '2024-12-31';

function calcularDiferenca(inicio, fim) {
  return new Date(fim) - new Date(inicio);
}

const resultado = calcularDiferenca(dataInicio, dataFim);
console.log(resultado);
