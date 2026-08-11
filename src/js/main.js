const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('activo');
});

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".oculto").forEach((el) => {
  observador.observe(el);
});

import { Contacto } from './Contacto.js';

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formulario");
  const listaContactosHTML = document.getElementById("lista-contactos");
  const errorMsg = document.getElementById("error");
  
  // Arreglo global para almacenar los objetos creados
  const listaObjetosContactos = [];

  if (formulario) {
    formulario.addEventListener("submit", (event) => {
      event.preventDefault(); // Evita que la página se recargue solo
      
      // Limpiamos mensajes anteriores
      if (errorMsg) errorMsg.textContent = "";

      // Capturamos los datos usando los atributos 'name' de tus inputs
      const nombreInput = formulario.elements["nombre"].value.trim();
      const correoInput = formulario.elements["correo"].value.trim();
      const planSelect = formulario.elements["plan"].value;

      // Validación básica
      if (!nombreInput || !correoInput) {
        if (errorMsg) errorMsg.textContent = "Todos los campos son obligatorios.";
        return;
      }

      // 🚀 INSTANCIACIÓN: Creamos el nuevo objeto de tipo Contacto
      const nuevoContacto = new Contacto(nombreInput, correoInput, planSelect);

      // Guardamos el objeto en nuestra base de datos local (arreglo)
      listaObjetosContactos.push(nuevoContacto);
      console.log("✅ Objeto Contacto creado con éxito:", nuevoContacto);

      // Creamos un nuevo elemento <li> en el HTML
      const nuevoLi = document.createElement("li");
      nuevoLi.innerHTML = nuevoContacto.generarItemHTML();
      
      // Lo añadimos a tu etiqueta <ul> del index.html
      if (listaContactosHTML) {
        listaContactosHTML.appendChild(nuevoLi);
      }

      // Limpiamos el formulario para el siguiente registro
      formulario.reset();
    });
  }

  // Lógica opcional para tu botón de Descargar contactos (JSON)
  const botonGuardar = document.getElementById("guardar");
  if (botonGuardar) {
    botonGuardar.addEventListener("click", () => {
      if (listaObjetosContactos.length === 0) {
        alert("No hay contactos registrados todavía para descargar.");
        return;
      }
      // Convierte todo el arreglo de objetos POO a texto JSON
      const jsonString = JSON.stringify(listaObjetosContactos, null, 2);
      const blob = new Blob([jsonString], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement("a");
      a.href = url;
      a.download = "contactos-pupusas.json";
      a.click();
    });
  }
});
