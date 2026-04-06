// con swicht dias de la semana
export let diaSemana: number = 9;
let nombreDia: string;
switch (diaSemana) {
    case 1:
        nombreDia = "Lunes";        
        break;
    case 2:
        nombreDia = "Martes";        
        break;  
    case 3:
        nombreDia = "Miercoles";        
        break;  
    case 4:
        nombreDia = "Jueves";        
        break;
    case 5:
        nombreDia = "Viernes";        
        break;  
    case 6:
        nombreDia = "Sabado";        
        break;
    case 7:
        nombreDia = "Domingo";        
        break;
    default:
        nombreDia = "No valido";
        break;
}
console.log("el dia de la semana es ", nombreDia);

