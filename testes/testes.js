// Testes simples das funções criadas

const {
  somar,
  subtrair,
  multiplicar,
  dividir,
  verificarParOuImpar,
  calcularMedia,
  calcularDobro,
  calcularQuadrado,
  converterCelsiusParaFahrenheit,
  verificarMaioridade
} = require("../src/funcoes");

console.log("Resultado da soma:", somar(10, 5));
console.log("Resultado da subtração:", subtrair(10, 5));
console.log("Resultado da multiplicação:", multiplicar(10, 5));
console.log("Resultado da divisão:", dividir(10, 5));
console.log("Divisão por zero:", dividir(10, 0));
console.log("Verificar par ou ímpar:", verificarParOuImpar(7));
console.log("Média das notas:", calcularMedia(7, 8, 9));
console.log("Dobro do número:", calcularDobro(6));
console.log("Quadrado do número:", calcularQuadrado(4));
console.log("Celsius para Fahrenheit:", converterCelsiusParaFahrenheit(30));
console.log("Verificação de maioridade:", verificarMaioridade(17));
