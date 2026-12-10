let datos = [];

let btnEnviar = document.getElementById("btnEnviar");
btnEnviar.addEventListener("click", function (e) {
  e.preventDefault();

  let nombre = document.querySelector("#nombre").value.trim();
  let apellidos = document.querySelector("#apellidos").value.trim();
  let fechaPedido = document.querySelector("#fechaPedido").value;
  let anticipo = document.querySelector("#anticipo").value;
  let restante = document.querySelector("#restante").value;
  let fechaEntrega = document.querySelector("#fechaEntrega").value;
  let descripcion = document.querySelector("#descripcion").value.trim();
  let estatus = document.querySelector("#estatus").value;

  // validación
  let mensaje = document.getElementById("mensaje");
  if (nombre === "" || apellidos === "" || descripcion === "") {
    mensaje.textContent = "Completa nombre, apellidos y descripción.";
    return;
  }
  if (fechaPedido === "" || fechaEntrega === "") {
    mensaje.textContent = "Elige las dos fechas.";
    return;
  }
  if (fechaEntrega < fechaPedido) {
    mensaje.textContent = "La entrega no puede ser antes del pedido.";
    return;
  }
  if (anticipo === "" || restante === "" || Number(anticipo) < 0 || Number(restante) < 0) {
    mensaje.textContent = "Anticipo y restante deben ser 0 o mayores.";
    return;
  }
  mensaje.textContent = "";

  datos.push({
    nombre: nombre,
    apellidos: apellidos,
    fechaPedido: fechaPedido,
    anticipo: anticipo,
    restante: restante,
    fechaEntrega: fechaEntrega,
    descripcion: descripcion,
    estatus: estatus,
  });

  let tabla = document.getElementById("tablaPedidos");
  let z = datos[datos.length - 1]; // el pedido que se acaba de agregar

  let f = document.createElement("tr");
  let n = document.createElement("td");
  let fp = document.createElement("td");
  let a = document.createElement("td");
  let r = document.createElement("td");
  let fe = document.createElement("td");
  let d = document.createElement("td");
  let s = document.createElement("td");
  let acc = document.createElement("td");

  n.textContent = z.nombre + " " + z.apellidos;
  fp.textContent = z.fechaPedido;
  a.textContent = "$" + z.anticipo;
  r.textContent = "$" + z.restante;
  fe.textContent = z.fechaEntrega;
  d.textContent = z.descripcion;

  // estatus: select para poder modificarlo
  let select = document.createElement("select");
  let opciones = ["Pendiente", "En proceso", "Entregado"];
  for (let o of opciones) {
    let op = document.createElement("option");
    op.textContent = o;
    if (o === z.estatus) {
      op.selected = true;
    }
    select.appendChild(op);
  }
  select.addEventListener("change", function () {
    z.estatus = select.value;
    borrar.disabled = z.estatus !== "Entregado"; // solo se puede eliminar si está entregado
  });
  s.appendChild(select);

  // botón eliminar (se activa cuando el estatus es Entregado)
  let borrar = document.createElement("button");
  borrar.textContent = "🗑️";
  borrar.className = "borrar";
  borrar.disabled = z.estatus !== "Entregado";
  borrar.addEventListener("click", function () {
    datos.splice(datos.indexOf(z), 1);
    f.remove();
  });
  acc.appendChild(borrar);

  // etiquetas para la vista en celular
  n.setAttribute("data-label", "Cliente");
  fp.setAttribute("data-label", "Fecha pedido");
  a.setAttribute("data-label", "Anticipo");
  r.setAttribute("data-label", "Restante");
  fe.setAttribute("data-label", "Fecha entrega");
  d.setAttribute("data-label", "Descripción");
  s.setAttribute("data-label", "Estatus");
  acc.setAttribute("data-label", "Acción");

  f.appendChild(n);
  f.appendChild(fp);
  f.appendChild(a);
  f.appendChild(r);
  f.appendChild(fe);
  f.appendChild(d);
  f.appendChild(s);
  f.appendChild(acc);

  tabla.appendChild(f);

  let fd = document.getElementById("formularioDatos");
  fd.reset();
  document.getElementById("nombre").focus();
});