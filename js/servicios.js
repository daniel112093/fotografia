let tipo = document.getElementById("tipos-de-fotografias");
tipo.innerHTML = "Tipos de fotografías";

let descripcion = document.getElementById("descripcion-servicio");
descripcion.innerHTML = "Ofrecemos una amplia variedad de servicios de fotografía, incluyendo retratos, paisajes, eventos y fotografía comercial. Nuestro equipo de fotógrafos profesionales está dedicado a capturar momentos especiales y crear imágenes de alta calidad que superen tus expectativas.";
descripcion.style.fontSize = "18px";
descripcion.style.color = "#7bb1ee";

let card= document.querySelectorAll(".card-title");
card[0].innerHTML = "Fotografía de paisaje";
card[1].innerHTML = "Fotografía de retrato";
card[2].innerHTML = "Fotografía de eventos";
card[3].innerHTML = "Fotografía comercial";
for (let i = 0; i < card.length; i++) {
  card[i].style.fontSize = "16px";
  card[i].style.color = "#001a38";
}