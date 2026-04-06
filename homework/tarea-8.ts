// Función que recibe un arreglo de strings y devuelve el string con la mayor cantidad de caracteres la palabra más larga del arreglo.

export let heroes = ['Deadpool', 'Ciclope', 'Magneto', 'Profesor Charles Xavier'];
let hero = largestNameOfArray( heroes );
console.log( hero ); // Profesor Charles Xavier

function largestNameOfArray( names: string[] ): string {
    let largestName = names[0];
    for ( let i = 1; i < names.length; i++ ) {
        if ( names[i].length > largestName.length ) {
            largestName = names[i];
        }
    }
    return largestName;
}