
// console.log('Hola Mundo !!!');
// console.log('prueba');
// console.log('10');
// console.log(10);
// console.log(10 + 10);
// console.log('10' + '10'); 
// console.log( ); 
// console.log(" "); 
// console.log("------------ "); 



let numberOfLines = 1;

export function printLineNumber() {
    // de uno en uno o de dos en dos 
    // numberOfLines = numberOfLines + 1; // otra forma de escribirlo
    console.log('ejecucion de linea # ', numberOfLines);

    numberOfLines += 1;

}

// imprimir el numero llamando la funcion 4 veces

// printLineNumber();
// printLineNumber();
// printLineNumber();
// printLineNumber();

//funcion en un ciclo para optimizacion de codigo
while (numberOfLines < 5) {
    printLineNumber();
}


//contador
// increaseNumberOfLines();
// console.log('ejecucion de linea # ', numberOfLines);
// //sumando de uno en uno

// increaseNumberOfLines();
// console.log('ejecucion de linea # ', numberOfLines);

// //codigo de la aplicacion}
// increaseNumberOfLines();
// console.log('ejecucion de linea # ', numberOfLines);




