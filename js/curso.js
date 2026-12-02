// Datos del curso: títulos, duración y precio. Los ids de las clases deben coincidir con
// los archivos de video (clases/<id>.mp4 en Firebase Storage) y con CLASES en functions/index.js.
window.CURSO = {
  nombre: "Aprende VideoIA",
  precio: "USD 9",
  modulos: [
    { n: 0, titulo: "Bienvenida", objetivo: "Sabes qué vas a lograr", clases: [
      { id: "bienvenida", titulo: "Bienvenida al curso", dur: "1:01", gratis: true } ] },
    { n: 1, titulo: "Guion", objetivo: "Tu guion listo", clases: [
      { id: "c11", num: "1.1", titulo: "El método", dur: "2:02" },
      { id: "c12", num: "1.2", titulo: "Del tema al guion", dur: "1:03" } ] },
    { n: 2, titulo: "Voz", objetivo: "La voz de tu video lista", clases: [
      { id: "c21", num: "2.1", titulo: "Narración natural con IA", dur: "0:47" } ] },
    { n: 3, titulo: "Animación", objetivo: "Tu video terminado y listo para publicar", clases: [
      { id: "c31", num: "3.1", titulo: "Animación 2D", dur: "1:00" },
      { id: "c32", num: "3.2", titulo: "Movimiento y 3D", dur: "0:55" },
      { id: "c33", num: "3.3", titulo: "Etiquetas, colores, efectos y música", dur: "0:56" } ] }
  ],
  extras: ["Pack de recursos en PDF (15 páginas): prompts, plantillas, guiones de ejemplo y checklist", "Certificado del programa", "Comunidad de alumnos"]
};
window.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
