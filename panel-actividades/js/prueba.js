/*
  === compracion 
 . !== distinto de 
 . ! no
*/ 

const tarea = "Comprar café";
const prioridad1 = "alta";

console.log(`Tarea: ${tarea}, Prioridad: ${prioridad1}`);

console.log("Hola");
        //console.log(maria);


const titulo = "Comprar café";
let completada = false;
const prioridad = "alta";
let contador = 0;

console.log(typeof titulo, typeof completada); //preguntar de que tipo es un valor

contador = contador + 1;
console.log("Tareas:", contador);

console.log(`Tarea: ${titulo} (prioridad ${prioridad})`);

console.log("3" + 1);
console.log(Number("3") + 1); //convertir un string a numero


const title = "Comprar café";

if (title.length >= 3) {
  console.log("Título válido");
}
else {
  console.log("El título es demasiado corto");
}

if (title.length >= 3 && title.length <= 80) {
  console.log("Longitud correcta");
}

//Lista
const tareas = ["Comprar café", "Preparar el informe", "Leer"];

//recorrer la lista
for (const tarea of tareas) {
  console.log(tarea);
}

for (let i = 0; i < 3; i++) {
  console.log(i);
}

let cuenta = 3;
while (cuenta > 0) {
  console.log(cuenta);
  cuenta = cuenta - 1;
}

//funcion
function saludar() {
  console.log("Hola");
}

saludar();   // imprime: Hola

function saludar(nombre) {
  console.log(`Hola ${nombre}`);
}

saludar("Ana");    // Hola Ana
saludar("Luis");   // Hola Luis

function esTituloValido(titulo2) {
  return titulo2.length >= 3 && titulo2.length <= 80;
}

esTituloValido("Comprar café");   // true
esTituloValido("ab");             // false

function esValido(anuncio){
    if(anuncio.length >= 3 && anuncio.length <= 80){
        return true;
    } else{
    return false;}
}
esValido("Comprar café");   // true

//Arrays
const tarea1 = {
  titulo: "Comprar café",
  prioridad: "alta",
  estado: "pendiente",
};

tarea.titulo     // "Comprar café"
tarea.estado     // "pendiente"

tareas[0].titulo   // "Comprar café"
tareas.length      // 2 (cantidad de elementos en el array)

// crear: añadir una tarea al final
tareas.push({ titulo: "Preparar dieta", prioridad: "media", estado: "pendiente" });

// contar
console.log(tareas.length);

// recorrer e imprimir cada título
for (const t of tareas) {
  console.log(`${t.titulo} (${t.estado})`);
}

// filtrar las pendientes
const pendientes = tareas.filter(t => t.estado === "pendiente");
tareas.push({titulo:"Comprar cena", prioridad:"media", estado:"pendiente"});


/* EVENTOS MAS USADOS

"click": un clic sobre un elemento, como el botón de completar o borrar.
"submit": el envío de un formulario.
"input": cada vez que cambia el valor de un campo mientras se escribe.


*/