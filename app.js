const input = document.getElementById("ingresar-tarea");
const boton = document.querySelector("button");
const listaDeTareas = document.getElementById("lista-de-tareas");

// Eventos

boton.addEventListener("click", agregarTarea);

input.addEventListener("keydown", function (e) {

    if (e.key == "Enter") {

        agregarTarea();

    }

});


function agregarTarea() {

    if (input.value) {

        let tareaNueva = document.createElement("div");
        tareaNueva.classList.add("tarea");


        let texto = document.createElement("p");
        texto.innerText = input.value;

        tareaNueva.appendChild(texto);


        let iconos = document.createElement("div");
        iconos.classList.add("iconos");

        tareaNueva.appendChild(iconos);


        let completar = document.createElement("i");
        completar.classList.add("bi", "bi-check-circle-fill", "icono-completar");

        completar.addEventListener("click", completarTarea);

       

        let editar = document.createElement("i");
        editar.classList.add("bi", "bi-pencil-square", "icono-editar");

        editar.addEventListener("click", editarTarea);

       

        let eliminar = document.createElement("i");
        eliminar.classList.add("bi", "bi-trash3-fill", "icono-eliminar");

        eliminar.addEventListener("click", eliminarTarea);

     

        iconos.append(completar, editar, eliminar);


        listaDeTareas.appendChild(tareaNueva);

        

        input.value = "";
        input.focus();

    }

    else {

        alert("Por favor ingresa una tarea.");

    }

}



function completarTarea(e) {

    let tarea = e.target.parentNode.parentNode;

    tarea.classList.toggle("completada");

}


function editarTarea(e) {

    let tarea = e.target.parentNode.parentNode;

    let texto = tarea.querySelector("p");

    let inputEditar = document.createElement("input");


    inputEditar.value = texto.innerText;

    tarea.replaceChild(inputEditar, texto);

    inputEditar.focus();
   
    inputEditar.addEventListener("keydown", function(evento){

        if(evento.key == "Enter"){

            guardarCambios();

        }

    });

    inputEditar.addEventListener("keydown", function(e){

    if(e.key == "Enter"){

        let nuevoTexto = document.createElement("p");

        if(inputEditar.value != ""){

            nuevoTexto.innerText = inputEditar.value;

        }else{

            nuevoTexto.innerText = "Sin nombre";

        }

        tarea.replaceChild(nuevoTexto, inputEditar);

    }

});

}



function eliminarTarea(e) {

    let tarea = e.target.parentNode.parentNode;

    tarea.remove();

}
