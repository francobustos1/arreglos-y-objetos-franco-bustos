# 📘 Proyecto: Arreglos y Objetos en JavaScript

Este proyecto es una práctica básica de **arreglos (arrays) en JavaScript**, donde se aplican métodos fundamentales como `push`, `pop`, `shift`, `forEach`, `map`, `filter` y `reduce`.

---

## 📁 Estructura del Proyecto

📂 proyecto-arreglos
├── index.html
└── script.js


---

## 🌐 Archivo `index.html`

Este archivo muestra un título en pantalla y conecta el archivo JavaScript externo:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>arreglos y objetos</title>
</head>
<body>
    <h1>arreglos y objetos</h1>
    <p>tarea de arreglos y objetos</p>
    <script src="script.js"></script>
</body>
</html>

🧠 Archivo script.js

Este archivo contiene toda la lógica del programa y el manejo de arreglos.

✅ Funciones utilizadas:

push() → Agrega un elemento

pop() → Elimina el último elemento

shift() → Elimina el primer elemento

forEach() → Recorre el arreglo

map() → Transforma los elementos

filter() → Filtra elementos

reduce() → Une los elementos en una sola cadena

📜 Código JavaScript:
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
            return "🍊 " + fruta;
    }
});

console.log("Frutas con emoji:", frutasConEmoji);

// Usar filter para frutas que empiezan con B
const frutasConB = frutas.filter(fruta => fruta.startsWith("B"));
console.log("Frutas que empiezan con 'B':", frutasConB);

// Usar reduce para unir todas las frutas
const frutasEnCadena = frutas.reduce((acumulador, fruta) => {
    return acumulador + ", " + fruta;
});
console.log("Todas las frutas en una cadena:", frutasEnCadena);

▶️ Cómo ejecutar el proyecto

Abrir el archivo index.html

Presionar F12

Ir a la pestaña Consola

Ver los resultados del programa

🎯 Objetivo del Proyecto

Aprender a trabajar con arreglos en JavaScript

Usar métodos modernos de arrays

Practicar recorrido, filtrado y transformación de datos

✅ Requisitos

Navegador web actualizado

Editor de código (opcional)

📌 Autor: Franco Bustos
📅 Trabajo práctico de JavaScript