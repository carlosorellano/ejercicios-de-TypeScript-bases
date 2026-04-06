export function saludo(name: string = "Nombre" ) {
    console.log("Hola", name);    
}
saludo("Carlos");

let primerNombre = "Juan";
saludo(primerNombre);

function sumarDosNumeros(num1: number, num2: number):number {
    return num1 + num2;
    // console.log("El resultado de la suma es:", num1 + num2);
}

sumarDosNumeros(5, 10);

let resultado : number  = sumarDosNumeros(5, 10);
console.log("El resultado de la suma es:", resultado);