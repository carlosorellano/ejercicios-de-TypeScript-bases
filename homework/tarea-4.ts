//calcular cual es el numero mayor en un arreglo sin funciones 
export const numeros = [3, 7, 2, 9, 5, 12];
const numeros2 = [4, 7, 2, 9, 5, 15];
let numeroMayor = numeros[0];//que significa esto? que el numero mayor es el primer numero del arreglo, es decir el numero 3

for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > numeroMayor) {
        numeroMayor = numeros[i];
    }
}

console.log(`El número mayor en el arreglo es: ${numeroMayor}`);    

//con funciones seria asi:
function encontrarNumeroMayor(numeros: number[]): number {
    let numeroMayor = numeros2[0];   
    for (let i = 1; i < numeros2.length; i++) {
        if (numeros2[i] > numeroMayor) {
            numeroMayor = numeros2[i];
        }   
    }
    return numeroMayor;
}

console.log(`El número mayor en el arreglo 2 es: ${encontrarNumeroMayor(numeros2)}`);