//convertir libras a kilogramos 

export const libras = 200;
const kilogramos = 10;

function convertirLibrasAKilogramos(libras: number): number {
    const kilogramos = libras * 0.453592;
    return kilogramos;
}
function convertirKilogramosALibras(kilogramos: number): number {
    const libras = kilogramos / 0.453592;
    return libras;
}


console.log(`${libras} libras son equivalentes a ${convertirLibrasAKilogramos(libras)} kilogramos.`);
console.log(`${kilogramos} kilogramos son equivalentes a ${convertirKilogramosALibras(kilogramos)} libras.`);




