const tareas = [
  { titulo: "Comprar Azucar", prioridad: "alta", estado: "pendiente" },
  { titulo: "Leer", prioridad: "baja", estado: "completada" },
  { titulo: "Dormir", prioridad: "alta", estado: "pendiente" },
];

function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    console.log("Título no válido");
    return false;
  }
  tareas.push({ titulo: titulo, prioridad: prioridad, estado: "pendiente" });
  return true;
}

function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}
//
const titulo = document.querySelector("h1");
titulo.textContent = "Mis tareas de hoy";

const primera = document.querySelector(".tarea");
primera.classList.toggle("hecha");

const li = document.createElement("li");
li.textContent = "Preparar informe";
li.classList.add("tarea");

const lista2 = document.querySelector("#lista-tareas");
lista2.append(li);


const lista = document.querySelector("#lista-tareas");

function renderTareas() {
  lista.innerHTML = "";               // 1. vaciar lo que haya
  for (const tarea of tareas) {        // 2. recorrer los datos
    const li = document.createElement("li");
    li.textContent = tarea.titulo;     // 3. construir el elemento
    lista.append(li);                  // 4. añadirlo a la página
  }
}

/*if (tareas.length === 0) {
  lista.innerHTML = "<li>No hay tareas. Crea una nueva tarea.</li>";
  return;
}*/
renderTareas();