export class Car {
    private readonly make: string;
    model: string;
    fecha: number;
    tipo: string;
    encendido: boolean = false;
    nivelCombustible: number;

    constructor(make: string, model: string) {
        //, fecha: number, tipo: string, encendido: boolean, nivelCombustible: number
        this.make = make;
        this.model = model;
        this.fecha = 0;
        this.tipo = "";
        this.encendido = false;
        this.nivelCombustible = 0;
    }

    //metodos
    startEngine() {
        if (this.encendido) {
            return
        }
        if (this.nivelCombustible <= 0) {
            console.log("No hay suficiente combustible para arrancar el motor.");
            return;
        }

        this.encendido = true;
        console.log("carro encendido!");


    }

    apagarCarro() {
        if (this.encendido) {
            this.encendido = false;
            console.log("carro apagado!");
        }
    }
    acelerar() {
        if (this.encendido) {
            console.log("carro acelerando!");
        }
    }

    //metodo para llenar el tanque de gasolina
    //gas > 100, this.nivelCombustible = 100
    //gas tiene positivo 
    //si esta lleno no sobre llenar 
    // si el tanque esta 50 y quiero llenar 30, el tanque se llena a 80
    // si el tanque esta 90 y quiero llenar 20, el tanque se llena a 100
    llenarTanque(gas: number) {
        if (gas <= 0) {
            console.log("La cantidad de combustible debe ser positiva.");
            return;
        }
        if (this.nivelCombustible >= 100) {
            console.log("El tanque ya está lleno. No se puede sobrellenar.");
            return;
        }

        if (this.nivelCombustible + gas > 100) {
            this.nivelCombustible = 100;
        } else {
            this.nivelCombustible += gas;
        }

    }
}

let myMazda = new Car("Mazda", "3"); //, 2026, "Sedan", false, 0
// console.log(myMazda);

myMazda.llenarTanque(50);
myMazda.llenarTanque(60);
console.log(myMazda);
myMazda.startEngine();
// myMazda.acelerar();
// myMazda.apagarCarro(); 