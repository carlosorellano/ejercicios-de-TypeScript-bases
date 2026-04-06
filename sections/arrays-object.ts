export interface Person {
    name: string;
    age: number;
    city: string;
    isActive?: boolean; // Optional property
    address : {
        street: string;
        number: number;
    }
}

let carlos: Person = {
    name: 'Carlos',
    age: 30,
    city: 'New York',
    isActive: true,
    address: {
        street: '123 Main St',
        number: 123
    }
}

let maria: Person = {
    name: 'Maria',
    age: 25,
    city: 'Los Angeles',
    address: {
        street: '456 Oak Ave',
        number: 456
    }
}

let juan: Person = {
    name: 'Juan',
    age: 35,
    city: 'Chicago',
    address: {
        street: '789 Pine Rd',
        number: 789
    }
}

let people: Person[] = [carlos, maria, juan]

// for (let person of people) {
//     console.log(`${person.name} is ${person.age} years old and lives in ${person.city} ${person.address.street}, ${person.address.number}.`)
// }
// console.log(people)

people.forEach(person => {
    console.log(`${person.name} is ${person.age} years old and lives in ${person.city} ${person.address.street}, ${person.address.number}.`)
})

// people.map(person => {
//     console.log(`${person.name} is ${person.age} years old and lives in ${person.city} ${person.address.street}, ${person.address.number}.`)
// })
