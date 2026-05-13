// Biblioteca de funções matemáticas simples
// Atividade de Informática para Internet

function somar(a, b) {
  return a + b;
}

function subtrair(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    return "Não é possível dividir por zero";
  }

  return a / b;
}

function verificarParOuImpar(numero) {
  if (numero % 2 === 0) {
    return "Par";
  }

  return "Ímpar";
}

function calcularMedia(nota1, nota2, nota3) {
  return (nota1 + nota2 + nota3) / 3;
}

function calcularDobro(numero) {
  return numero * 2;
}

function calcularQuadrado(numero) {
  return numero * numero;
}

function converterCelsiusParaFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

function verificarMaioridade(idade) {
  if (idade >= 18) {
    return "Maior de idade";
  }

  return "Menor de idade";
}

module.exports = {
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
};
