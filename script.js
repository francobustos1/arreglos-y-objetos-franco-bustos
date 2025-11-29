const frutas = ["Manzana", "Banana", "Cereza"]; 
console.log("frutas:", frutas);

// Agregar un elemento al final
frutas.push("Naranja");
console.log("despues de agregar Naranja:", frutas);

// Eliminar el último elemento
frutas.pop();
console.log("despues de eliminar el ultimo elemento:", frutas);

// Eliminar el primer elemento
frutas.shift();
console.log("despues de eliminar el primer elemento:", frutas);

// Recorrer el arreglo
frutas.forEach((fruta, indice) => {
    console.log("Fruta en el índice", indice + ":", fruta);
});

// Usar map para agregar un emoji a cada fruta
const frutasConEmoji = frutas.map(fruta => {
    switch(fruta) {
        case "Manzana":
            return "🍎 " + fruta;
        case "Banana":
            return "🍌 " + fruta;
        case "Cereza":
            return "🍒 " + fruta;
        default:
            return "🍊 " + fruta; // Para cualquier otra fruta
    }
});

console.log("Frutas con emoji:", frutasConEmoji);

// 🔍 Usar filter para quedarnos solo con las frutas que empiezan con 'B'
const frutasConB = frutas.filter(fruta => fruta.startsWith("B"));
console.log("Frutas que empiezan con 'B':", frutasConB);

// ➕ Usar reduce para crear una cadena con todas las frutas separadas por comas
const frutasEnCadena = frutas.reduce((acumulador, fruta) => {
    return acumulador + ", " + fruta;
});
console.log("Todas las frutas en una cadena:", frutasEnCadena);