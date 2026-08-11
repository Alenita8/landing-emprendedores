// Clase que modela la información de cada persona interesada
export class Contacto {
  constructor(nombre, correo, plan) {
    this.nombre = nombre;
    this.correo = correo;
    this.plan = plan;
    this.fechaReg = new Date().toLocaleDateString();
  }

  // Método para formatear cómo se verá en la lista HTML
  generarItemHTML() {
    return `
      <strong>${this.nombre}</strong> (${this.correo}) 
      — Interesado en: <span class="badge-plan">${this.plan}</span>
    `;
  }
}
