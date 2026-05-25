const args = process.argv.slice(2);

const operacion = args[0];
const num1 = parseFloat(args[1]);
const num2 = parseFloat(args[2]);

let resultado;

if (operacion === 'sumar') {
  resultado = num1 + num2;
}

if (operacion === 'restar') {
  resultado = num1 - num2;
}

if (operacion === 'multiplicar') {
  resultado = num1 * num2;
}

if (operacion === 'dividir') {
  resultado = num1 / num2;
}

console.log("Resultado:", resultado);