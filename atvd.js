const nomes = ["Ana", "Bruno", "Carla", "Daniel", "Eduarda"];
nomes.forEach((nome, index) => console.log(`${index + 1}. ${nome}`));

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const numerosDobrados = numeros.map(numero => numero * 2);
console.log("Original:", numeros);
console.log("Dobrados:", numerosDobrados);

const numerosImpares = numeros.filter(numero => numero % 2 !== 0);
console.log("Original:", numeros);
console.log("Ímpares:", numerosImpares);