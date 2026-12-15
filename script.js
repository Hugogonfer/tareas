function agregarTarea() {

    const input = document.getElementById("tarea");
    const lista = document.getElementById("lista");

    if (input.value.trim() === "") {
        alert("Escribe una tarea");
        return;
    }

    const nuevaTarea = document.createElement("li");
    nuevaTarea.textContent = input.value;

    // Crear el botón de borrar
    const btnBorrar = document.createElement("button");
    btnBorrar.textContent = "Borrar";
    btnBorrar.style.marginLeft = "10px";

    // Eliminar la tarea al pulsar el botón
    btnBorrar.addEventListener("click", function() {
        nuevaTarea.remove();
    });

    // Añadir el botón a la tarea
    nuevaTarea.appendChild(btnBorrar);

    lista.appendChild(nuevaTarea);

    input.value = "";
}