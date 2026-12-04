/*
const titulo = document.querySelector("h1");
const lista = document.querySelector("#lista-tareas");
const primeraHecha4 = document.querySelector(".hecha");
*/

//Cuando quieres todos los elementos que coinciden, no solo el primero, usas querySelectorAll, que devuelve una lista
const tareas = document.querySelectorAll(".tarea");
for (const tarea of tareas) {
  console.log(tarea.textContent);
}

 const titulo = document.querySelector("h1");
console.log(titulo.textContent);   // "Mi panel de actividades" Sirve PARA cualquier elemento con texto titulo, parrafo o l1

const campo = document.querySelector("#titulo");
console.log(campo.value);   // lo que haya escrito el usuario input textare o select se usa value

//Para leer un atributo cualquiera está getAttribute:
const enlace = document.querySelector("a");
console.log(enlace.getAttribute("href"));

//Y para preguntar si un elemento tiene una clase, classList.contains, que devuelve un booleano, perfecto para un if:
const tarea = document.querySelector(".tarea");
if (tarea.classList.contains("hecha")) {
  console.log("Esta tarea está completada");
}

//const titulo = document.querySelector("h1");
titulo.textContent = "Mis tareas de hoy";

//const campo = document.querySelector("#titulo");
campo.value = "";

//cambiar la clase de un elemento, classList.add, classList.remove y classList.toggle:
//const tarea = document.querySelector(".tarea");
tarea.classList.add("hecha");      // le pone la clase
tarea.classList.remove("hecha");   // se la quita
tarea.classList.toggle("hecha");   // la pone si no está, la quita si está

/*cambiar un estilo a mano con 
element.style.color = "red", y un atributo con 
setAttribute.*/

//Crear un elemento
const li = document.createElement("li");
li.textContent = "Comprar agua";
li.classList.add("tarea");
 
// usando Append se añade como hijo de un elemento que sí está en la página
const lista = document.querySelector("#lista-tareas");
lista.append(li);

//para remover
li.remove();