//titulo de galeria.html
let tituloGaleria = document.getElementById("galeria-titulo");
tituloGaleria.textContent = "Galería de Fotografía";
 let parrafoGaleria = document.querySelector(".galeria p");
parrafoGaleria.textContent = "Explora nuestra colección de imágenes capturadas con pasión y creatividad.";


//carrusel de galeria.html
let carrusel = document.getElementById("carrusel");
let pista = document.getElementById("pista");
let diapositivas = pista.getElementsByClassName("diapositiva");
let btnAnterior = document.getElementById("btnAnterior");
let btnSiguiente = document.getElementById("btnSiguiente");
let contenedorPuntos = document.getElementById("puntos");

let actual = 0;
let temporizador = null;
const total = diapositivas.length;

// crear los puntitos con createElement
const puntos = [];
for (let i = 0; i < total; i++) {
  const punto = document.createElement("button");
  punto.type = "button";
  punto.className = "punto";
  punto.setAttribute("aria-label", "Ir a la foto " + (i + 1));
  punto.addEventListener("click", function () {
    mostrar(i);
    reiniciarAutomatico();
  });
  contenedorPuntos.appendChild(punto);
  puntos.push(punto);
}

// mostrar una diapositiva 
function mostrar(n) {
  actual = (n + total) % total; // da la vuelta: después de la última va la primera
  pista.style.transform = "translateX(-" + actual * 100 + "%)";

  for (let i = 0; i < puntos.length; i++) {
    puntos[i].classList.remove("activo");
  }
  puntos[actual].classList.add("activo");
}

//  botones 
btnSiguiente.addEventListener("click", function () {
  mostrar(actual + 1);
  reiniciarAutomatico();
});

btnAnterior.addEventListener("click", function () {
  mostrar(actual - 1);
  reiniciarAutomatico();
});

// teclado (flechas izquierda y derecha) 
document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowRight") {
    mostrar(actual + 1);
    reiniciarAutomatico();
  }
  if (e.key === "ArrowLeft") {
    mostrar(actual - 1);
    reiniciarAutomatico();
  }
});

// deslizar con el dedo en celular
let inicioX = 0;
carrusel.addEventListener("touchstart", function (e) {
  inicioX = e.touches[0].clientX;
});
carrusel.addEventListener("touchend", function (e) {
  let diferencia = e.changedTouches[0].clientX - inicioX;
  if (diferencia < -50) mostrar(actual + 1);
  if (diferencia > 50) mostrar(actual - 1);
  reiniciarAutomatico();
});

//  cambio automático cada 2 segundos 
function iniciarAutomatico() {
  // si la persona prefiere menos movimiento, no se mueve solo
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  temporizador = setInterval(function () {
    mostrar(actual + 1);
  }, 2000);
}

function detenerAutomatico() {
  clearInterval(temporizador);
}

function reiniciarAutomatico() {
  detenerAutomatico();
  iniciarAutomatico();
}

// se pausa al pasar el mouse por encima
carrusel.addEventListener("mouseenter", detenerAutomatico);
carrusel.addEventListener("mouseleave", iniciarAutomatico);

// arrancar
mostrar(0);
iniciarAutomatico();