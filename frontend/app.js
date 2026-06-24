const API = "/autos";

function cargar() {
  fetch(API)
    .then(r => r.json())
    .then(data => {
      document.getElementById("lista").innerHTML =
        data.map(a => `
          <div class="auto">
            <h3>${a.marca} ${a.modelo}</h3>
            <p>Año: ${a.anio}</p>
            <p>${a.color} • $${a.precio}</p>
          </div>
        `).join("");
    });
}

function agregar() {
  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      marca: marca.value,
      modelo: modelo.value,
      anio: anio.value,
      color: color.value,
      precio: precio.value
    })
  }).then(() => cargar());
}

document.addEventListener("DOMContentLoaded", cargar);