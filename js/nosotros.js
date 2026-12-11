let n = document.getElementById("nosotros");
n.innerHTML = "Conoce al equipo de trabajo";

let d=document.getElementById("des")
d.innerHTML = "Somos un grupo de fotógrafos que nos especializamos en distintos tipos de fotografía, para poder ofrecerle a nuestros clientes la mejor experiencia y calidad en cada sesión fotográfica.";
d.style.textAlign = "justify";
d.style.fontSize = "1.2rem";
d.style.color = "rgb(0, 200, 245)";

let datos= document.getElementsByClassName("datos");
datos[0].getElementsByTagName("h3")[0].innerHTML = "Homero Sanchez";
datos[1].getElementsByTagName("h3")[0].innerHTML = "Vozz";
datos[2].getElementsByTagName("h3")[0].innerHTML = "Mario Gonzalez";
datos[3].getElementsByTagName("h3")[0].innerHTML = "Valeria Montes";
datos[4].getElementsByTagName("h3")[0].innerHTML = "Evelyn Torres";
datos[5].getElementsByTagName("h3")[0].innerHTML = "Daniel Alonso";

let cargo= document.getElementsByClassName("cargo");
cargo[0].innerHTML = "Especialista en foto para paisajes";
cargo[1].innerHTML = "Especialista en foto para retratos";
cargo[2].innerHTML = "Especialista en foto para Animales";
cargo[3].innerHTML = "Especialista en fotografía de producto";
cargo[4].innerHTML = "Especialista en fotografía para eventos";
cargo[5].innerHTML = "Representante de la empresa y especialista en edicion de fotos";