let pedidos = [
  {
    nombre: "Ana",
    apellidos: "López",
    fechaPedido: "2026-12-01",
    anticipo: 500,
    restante: 1000,
    fechaEntrega: "2026-12-20",
    descripcion: "Sesión de fotos de paisaje",
    estatus: "En proceso",
  },
  {
    nombre: "Carlos",
    apellidos: "Aguilar",
    fechaPedido: "2026-12-09",
    anticipo: 1200,
    restante: 1500,
    fechaEntrega: "2026-12-31",
    descripcion: "Cobertura de evento",
    estatus: "Pendiente",
  },
];

let tablaPedidos = document.querySelector("#tablaPedidos");
tablaPedidos.innerHTML = "";
for (let x of pedidos) {
  let fila = document.createElement("tr");
  fila.innerHTML = `<td data-label="Cliente">${x.nombre} ${x.apellidos}</td>
    <td data-label="Fecha pedido">${x.fechaPedido}</td>
    <td data-label="Anticipo">$${x.anticipo}</td>
    <td data-label="Restante">$${x.restante}</td>
    <td data-label="Fecha entrega">${x.fechaEntrega}</td>
    <td data-label="Descripción">${x.descripcion}</td>
    <td data-label="Estatus">
      <select>
        <option ${x.estatus === "Pendiente" ? "selected" : ""}>Pendiente</option>
        <option ${x.estatus === "En proceso" ? "selected" : ""}>En proceso</option>
        <option ${x.estatus === "Entregado" ? "selected" : ""}>Entregado</option>
      </select>
    </td>
    <td data-label="Acción"><button class="borrar">🗑️</button></td>`;

  let select = fila.querySelector("select");
  let borrar = fila.querySelector("button");
  borrar.disabled = x.estatus !== "Entregado"; // solo se puede eliminar si está entregado

  select.addEventListener("change", function () {
    x.estatus = select.value;
    borrar.disabled = x.estatus !== "Entregado";
  });

  borrar.addEventListener("click", function () {
    pedidos.splice(pedidos.indexOf(x), 1);
    fila.remove();
  });

  tablaPedidos.appendChild(fila);
}