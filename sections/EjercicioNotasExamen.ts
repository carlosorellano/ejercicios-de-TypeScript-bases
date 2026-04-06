//para determinar que calificion saco segun rango con if y else 
export let calificacion: number = 80;
let notaCalificacion:string ;
if (calificacion === 100) {
   notaCalificacion = "5";
} else if (calificacion >= 80) {
   notaCalificacion = "4";
} else if (calificacion >= 50) {
   notaCalificacion = "3";
} else if (calificacion >= 30) {
   notaCalificacion ="2";
} else {
   notaCalificacion = "1";
}
console.log("mi calificacion es ", notaCalificacion);