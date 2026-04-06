export let person = {
    name: "Carlos",
    age: 30,
    city: "New York",
    isActive: true,
    hobbies: ["leer" , "viajar", "cantar", "bailar"],
    toString(){
        let objectString = this.name + " tiene " + this.age + " años, vive en " + this.city + " y sus hobbies son: " + this.hobbies.join(", ");// this hace referencia al objeto actual, join es para unir los elementos del array con una coma y un espacio    
        console.log(objectString);
    }
}

// console.log(person);
// console.log(person.name);
// console.log(person.hobbies[0]);
// console.log(person.hobbies.length);
// console.log(person.hobbies.push("cocinar"));//
// console.log(person.isActive);
// console.log(person.hobbies);
// console.log(person.hobbies.pop());
// console.log(person.hobbies);
// console.log(person.name.toUpperCase());
person.toString();