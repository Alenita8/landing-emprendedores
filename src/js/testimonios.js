// Agregamos "export" al inicio de la clase
export class Testimonio {
  constructor(nombre, empresa, texto) {
    this.nombre = nombre;
    this.empresa = empresa;
    this.texto = texto;
  }

  aHTML() {
    return `
      <article class="tarjeta-testimonio">
        <p class="testimonio-texto">"${this.texto}"</p>
        <h4 class="testimonio-autor">— ${this.nombre}</h4>
        <span class="testimonio-empresa">${this.empresa}</span>
      </article>
    `;
  }
}

// Creamos una función para inicializar los testimonios
export function inicializarTestimonios() {
  const contenedor = document.getElementById("contenedor-testimonios");
  if (contenedor) {
    const listaTestimonios = [
      new Testimonio("Carlos Mendoza", "Cliente Frecuente", "¡Las mejores pupusas de revueltas que he probado! El queso tiene el punto perfecto."),
      new Testimonio("Andrea Rivas", "Amante del Loroco", "La masa es súper suave y los ingredientes se sienten fresquísimos. Sabor 100% tradicional.")
    ];
    contenedor.innerHTML = listaTestimonios.map(t => t.aHTML()).join("");
  }
}
