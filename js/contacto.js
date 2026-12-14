const tituloContacto = document.getElementById("titulo-contacto");
tituloContacto.textContent = "Contáctanos";

const descContacto = document.getElementById("desc-contacto");
descContacto.textContent = "Escribenos como fue tu experiencia con nosotros o si tienes alguna duda, sugerencia o comentario. ¡Nos encantaría saber de ti!";
descContacto.style.color = "rgb(0, 200, 245)";

document.getElementById("info-ubicacion").textContent = "Av. Madero Poniente #450, Col. Centro, C.P. 58000, Morelia, Michoacán.";
document.getElementById("info-telefono").textContent = "+52 (443) 234 5678 / WhatsApp: +52 (443) 987 6543";
document.getElementById("info-correo").textContent = "contacto@goldenlens.mx";
document.getElementById("info-horario").textContent = "Lunes a Viernes de 10:00 AM a 7:00 PM · Sábados de 10:00 AM a 3:00 PM";

const formContacto = document.getElementById("form-contacto");
const estadoForm = document.getElementById("estado-form");

formContacto.addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  if (!nombre || !correo || !mensaje) {
    estadoForm.textContent = "Por favor completa tu nombre, correo y mensaje.";
    estadoForm.style.color = "#ffb3b3";
    return;
  }

  estadoForm.textContent = `¡Gracias, ${nombre}! Tu mensaje fue enviado. Te responderemos pronto.`;
  estadoForm.style.color = "#8be6ff";
  formContacto.reset();
});