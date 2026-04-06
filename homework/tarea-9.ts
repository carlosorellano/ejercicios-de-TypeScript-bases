//Crear una función que reciba un arreglo como argumento, la función debe de retornar un
// nuevo arreglo pero filtrando todos los nombres que empiezan con una determinada letra.

let heroes = ['Doom', 'Dr. Strange', 'Hulk', 'She Hulk', 'Spiderman', 'Captain Marvel', 'Sonya'];
let herosWithLetterS = heroesThatStartsWith(heroes, 'S');
console.log(herosWithLetterS); // She Hulk, Spiderman

function heroesThatStartsWith(heroes: string[], letter: string): string[] {
    let filteredHeroes: string[] = [];
    for (let hero of heroes)// Recorre cada elemento del arreglo de héroes, almacenando cada nombre en la variable "hero"
    {
        if (hero.startsWith(letter)) { // Verifica si el nombre del héroe comienza con la letra especificada    
            filteredHeroes.push(hero);// Si es así, agrega el héroe al nuevo arreglo de héroes filtrados
        }
    }
    return filteredHeroes;
}

