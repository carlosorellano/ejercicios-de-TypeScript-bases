
//determinar en un arreglo sin funciones cual numero es par e impar
export const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const numerosPares: number[] = [];
const numerosImpares: number[] = [];    

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        numerosPares.push(numeros[i]);//push? es un metodo de los arreglos que agrega un elemento al final del arreglo, en este caso el numero par que se encuentra en la posicion i del arreglo numeros.
    } else {
        numerosImpares.push(numeros[i]);
    }   
}

console.log(`Los números pares en el arreglo son: ${numerosPares.join(', ')}.`);
console.log(`Los números impares en el arreglo son: ${numerosImpares.join(', ')}.`);
//join(', ')? es un metodo de los arreglos que convierte el arreglo en una cadena de texto, separando los elementos por el string que se le pase como argumento, en este caso una coma y un espacio.