import Contacto from "./utilidades.js";

let agenda = []; // Arreglo que guarda todos los contactos

// Referencias a elementos del DOM
const tabla = document.getElementById("tablaContactos");
const inputIdentificacion = document.getElementById("identificacion");
const inputNombre = document.getElementById("nombre");
const inputApellido = document.getElementById("apellido");
const inputCorreo = document.getElementById("correo");
const inputCelular = document.getElementById("celular");

// Función para renderizar la tabla
function mostrarContactos() {
  tabla.innerHTML = "";
  agenda.forEach((c) => {
    let fila = `
      <tr>
        <td>${c.identificacion}</td>
        <td>${c.nombre}</td>
        <td>${c.apellido}</td>
        <td>${c.correo}</td>
        <td>${c.celular}</td>
      </tr>
    `;
    tabla.innerHTML += fila;
  });
}

// Agregar contacto
function agregarContacto() {
  let id = inputIdentificacion.value;
  let existe = agenda.find((c) => c.identificacion === id);

  if (existe) {
    alert("Ya existe un contacto con esa identificación");
    return;
  }

  let nuevo = new Contacto(
    id,
    inputNombre.value,
    inputApellido.value,
    inputCorreo.value,
    inputCelular.value
  );

  agenda.push(nuevo);
  mostrarContactos();
  limpiarFormulario();
}

// Consultar contacto por identificación
function consultarContacto() {
  let id = inputIdentificacion.value;
  let contacto = agenda.find((c) => c.identificacion === id);

  if (contacto) {
    inputNombre.value = contacto.nombre;
    inputApellido.value = contacto.apellido;
    inputCorreo.value = contacto.correo;
    inputCelular.value = contacto.celular;
  } else {
    alert("Contacto no encontrado");
  }
}

// Actualizar contacto
function actualizarContacto() {
  let id = inputIdentificacion.value;
  let contacto = agenda.find((c) => c.identificacion === id);

  if (contacto) {
    contacto.nombre = inputNombre.value;
    contacto.apellido = inputApellido.value;
    contacto.correo = inputCorreo.value;
    contacto.celular = inputCelular.value;

    mostrarContactos();
    limpiarFormulario();
  } else {
    alert("Contacto no encontrado");
  }
}

// Eliminar contacto
function eliminarContacto() {
  let id = inputIdentificacion.value;
  agenda = agenda.filter((c) => c.identificacion !== id);

  mostrarContactos();
  limpiarFormulario();
}

// Limpiar formulario
function limpiarFormulario() {
  inputIdentificacion.value = "";
  inputNombre.value = "";
  inputApellido.value = "";
  inputCorreo.value = "";
  inputCelular.value = "";
}

// Eventos de los botones
document.getElementById("btnAgregar").addEventListener("click", agregarContacto);
document.getElementById("btnConsultar").addEventListener("click", consultarContacto);
document.getElementById("btnActualizar").addEventListener("click", actualizarContacto);
document.getElementById("btnEliminar").addEventListener("click", eliminarContacto);
