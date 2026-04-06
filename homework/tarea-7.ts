//evaluar cual numero es mayor entre 4 numeros
let maxValue = max( 1, 3, 9, 3);

function max( a: number, b: number, c: number, d: number ): number {
    let maxValue = a;   
    if ( b > maxValue ) {
        maxValue = b;
    }   
    if ( c > maxValue ) {
        maxValue = c;
    }   
    if ( d > maxValue ) {
        maxValue = d;
    }
    return maxValue;
}

console.log( maxValue ); // 9
