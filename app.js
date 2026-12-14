const PUNTOS_PARQUE = [
  {
    nombre: "Ex Convento del Desierto de los Leones",
    coords: [19.3133, -99.3105],
    categoria: "acopio",
    etiqueta: "Punto de información y contenedores",
    detalle: "Zona principal de visitantes. Ubica los contenedores diferenciados antes de ingresar a senderos y evita dejar residuos fuera de los depósitos."
  },
  {
    nombre: "Cruz Blanca (Acceso y estacionamiento)",
    coords: [19.3210, -99.3185],
    categoria: "acopio",
    etiqueta: "Acceso principal y control",
    detalle: "Punto de llegada de transporte y ciclistas. Prepara tu bolsa reutilizable para regresar con todos tus empaques."
  },
  {
    nombre: "Zona de Peteretes (Área recreativa)",
    coords: [19.3160, -99.3065],
    categoria: "critico",
    etiqueta: "Punto crítico de residuos",
    detalle: "Alta concentración de alimentos los fines de semana. Evita el uso de unicel y plásticos de un solo uso."
  },
  {
    nombre: "Senderos Principales y Manantiales",
    coords: [19.3080, -99.3125],
    categoria: "critico",
    etiqueta: "Ruta ecológica Cero Residuos",
    detalle: "Área sensible de recarga hídrica y hábitat de fauna nativa. Prohibido abandonar colillas, vidrio o restos orgánicos."
  }
];

const map = L.map("leaflet-map").setView([19.3145, -99.312], 14);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
  maxZoom: 18
}).addTo(map);

const layerGroup = L.layerGroup().addTo(map);

function renderMarkers(filtro) {
  layerGroup.clearLayers();
  const filtrados = filtro === "todos"
    ? PUNTOS_PARQUE
    : PUNTOS_PARQUE.filter((p) => p.categoria === filtro);

  filtrados.forEach((punto) => {
    const color = punto.categoria === "critico" ? "#b42318" : "#2d6a4f";
    const marker = L.circleMarker(punto.coords, {
      radius: 10,
      fillColor: color,
      color: "#ffffff",
      weight: 2,
      opacity: 1,
      fillOpacity: 0.9
    });

    marker.bindPopup(
      `<strong>${punto.nombre}</strong><br><em>${punto.etiqueta}</em><br>${punto.detalle}`
    );
    marker.addTo(layerGroup);
  });
}

renderMarkers("todos");

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMarkers(btn.dataset.filter);
  });
});

const form = document.getElementById("compromiso-form");
const statusBox = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    const firstInvalid = form.querySelector(":invalid");
    if (firstInvalid) firstInvalid.focus();
    statusBox.textContent = "Por favor completa todos los campos obligatorios antes de enviar.";
    statusBox.className = "status-msg visible error";
    return;
  }

  const data = new FormData(form);
  const nombre = data.get("nombre").toString().trim();
  const zona = data.get("zona").toString();
  const tipo = data.get("tipo").toString();
  const comentario = data.get("comentario").toString().trim();

  const textoWhatsApp = encodeURIComponent(
    `🌲 *Bosque Limpio — Desierto de los Leones (ODS 15)*\n` +
    `• Participante: ${nombre}\n` +
    `• Tipo: ${tipo}\n` +
    `• Zona: ${zona}\n` +
    `• Mensaje: ${comentario}\n` +
    `#SOYVOLUNTARIOCEFODEH`
  );

  statusBox.innerHTML = "";
  const msg = document.createElement("p");
  msg.textContent = `¡Gracias, ${nombre}! Tu ${tipo.toLowerCase()} en "${zona}" quedó registrado localmente.`;
  const link = document.createElement("a");
  link.href = `https://wa.me/?text=${textoWhatsApp}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "btn btn-secondary";
  link.textContent = "Compartir por WhatsApp";

  statusBox.appendChild(msg);
  statusBox.appendChild(link);
  statusBox.className = "status-msg visible";
  form.reset();
});
