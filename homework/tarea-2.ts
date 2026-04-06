//convertir kilometros a milllas
export const kilometros = 10;
function convertirKilometrosAMillas(kilometros: number): number {
    const millas = kilometros * 0.62;
    return millas;
}
function convertirMillasAKilometros(millas: number): number {
    const kilometros = millas / 0.62    ;
    return kilometros;
}

console.log(`${kilometros} kilómetros son equivalentes a ${convertirKilometrosAMillas(kilometros)} millas.`);
console.log(`${convertirKilometrosAMillas(kilometros)} millas son equivalentes a ${convertirMillasAKilometros(convertirKilometrosAMillas(kilometros))} kilómetros.`);   