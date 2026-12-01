const PACIENTES = [
  {
    id: 1,
    codigo: "EXP-101",
    nombre: "Max",
    especie: "Canino",
    raza: "Golden Retriever",
    edad: "4 años",
    tutor: "Carlos Mendoza",
    telefono: "+58 412-5550192",
    alergias: "Ninguna reportada",
    estado: "Estable",
    peso: "29.4 kg",
    temperatura: "38.4 °C",
    frecuencia: "88 lpm",
    consultas: [
      {
        fecha: "2026-11-18",
        titulo: "Control preventivo y refuerzo séxtuple",
        detalle: "Paciente alerta, mucosas rosadas. Se aplica vacuna anual y desparasitación interna."
      },
      {
        fecha: "2026-08-04",
        titulo: "Evaluación dermatológica leve",
        detalle: "Irritación superficial en pabellón auricular derecho. Tratamiento tópico por 7 días."
      }
    ]
  },
  {
    id: 2,
    codigo: "EXP-102",
    nombre: "Luna",
    especie: "Felino",
    raza: "Calicó Doméstico",
    edad: "2 años",
    tutor: "Valeria Rojas",
    telefono: "+58 414-5550843",
    alergias: "Sensibilidad a penicilinas",
    estado: "En seguimiento",
    peso: "4.1 kg",
    temperatura: "38.7 °C",
    frecuencia: "142 lpm",
    consultas: [
      {
        fecha: "2026-11-25",
        titulo: "Control renal y dieta húmeda",
        detalle: "Hidratación estable. Continuar dieta urinaria y repetir perfil bioquímico en 30 días."
      }
    ]
  },
  {
    id: 3,
    codigo: "EXP-103",
    nombre: "Rocky",
    especie: "Canino",
    raza: "Beagle",
    edad: "6 años",
    tutor: "Andrés Silva",
    telefono: "+58 424-5550311",
    alergias: "Ninguna reportada",
    estado: "Estable",
    peso: "13.8 kg",
    temperatura: "38.2 °C",
    frecuencia: "94 lpm",
    consultas: [
      {
        fecha: "2026-10-12",
        titulo: "Profilaxis dental",
        detalle: "Limpieza ultrasónica sin complicaciones. Recuperación anestésica normal."
      }
    ]
  },
  {
    id: 4,
    codigo: "EXP-104",
    nombre: "Kira",
    especie: "Felino",
    raza: "Siamés",
    edad: "3 años",
    tutor: "Mariana Pérez",
    telefono: "+58 412-5550774",
    alergias: "Polvo ambiental",
    estado: "Estable",
    peso: "3.9 kg",
    temperatura: "38.5 °C",
    frecuencia: "136 lpm",
    consultas: [
      {
        fecha: "2026-11-02",
        titulo: "Chequeo general y corte de uñas",
        detalle: "Sin signos respiratorios. Peso óptimo mantenido."
      }
    ]
  },
  {
    id: 5,
    codigo: "EXP-105",
    nombre: "Toby",
    especie: "Exótico",
    raza: "Conejo Enano Holandés",
    edad: "1 año",
    tutor: "Luis Herrera",
    telefono: "+58 416-5550920",
    alergias: "Ninguna reportada",
    estado: "En seguimiento",
    peso: "1.4 kg",
    temperatura: "39.1 °C",
    frecuencia: "190 lpm",
    consultas: [
      {
        fecha: "2026-11-27",
        titulo: "Revisión de desgaste dental",
        detalle: "Se ajusta dieta rica en heno timothy. Próximo control en 2 semanas."
      }
    ]
  },
  {
    id: 6,
    codigo: "EXP-106",
    nombre: "Nala",
    especie: "Canino",
    raza: "Labrador Mestizo",
    edad: "5 años",
    tutor: "Sofía Castro",
    telefono: "+58 414-5550615",
    alergias: "Picadura de pulga",
    estado: "Estable",
    peso: "26.2 kg",
    temperatura: "38.3 °C",
    frecuencia: "84 lpm",
    consultas: [
      {
        fecha: "2026-09-20",
        titulo: "Control antiparasitario trimestral",
        detalle: "Administración de tableta masticable mensual. Piel sana."
      }
    ]
  }
];

// Menú móvil responsive (375 px)
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Lógica Pantalla 2: Listado y filtrado en tiempo real
const patientsGrid = document.getElementById("patientsGrid");
if (patientsGrid) {
  const searchInput = document.getElementById("searchInput");
  const speciesFilter = document.getElementById("speciesFilter");
  const statusFilter = document.getElementById("statusFilter");
  const resultsCounter = document.getElementById("resultsCounter");

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get("q");
  if (initialQuery && searchInput) {
    searchInput.value = initialQuery;
  }

  function renderPatients() {
    const query = (searchInput?.value || "").toLowerCase().trim();
    const species = speciesFilter?.value || "todos";
    const status = statusFilter?.value || "todos";

    const filtered = PACIENTES.filter((p) => {
      const matchesText =
        p.nombre.toLowerCase().includes(query) ||
        p.raza.toLowerCase().includes(query) ||
        p.tutor.toLowerCase().includes(query) ||
        p.codigo.toLowerCase().includes(query);
      const matchesSpecies = species === "todos" || p.especie === species;
      const matchesStatus = status === "todos" || p.estado === status;
      return matchesText && matchesSpecies && matchesStatus;
    });

    if (resultsCounter) {
      resultsCounter.textContent = `Mostrando ${filtered.length} de ${PACIENTES.length} pacientes registrados`;
    }

    if (filtered.length === 0) {
      patientsGrid.innerHTML = `
        <article class="card">
          <h3>Sin coincidencias</h3>
          <p>No se encontraron pacientes con los filtros actuales.</p>
        </article>
      `;
      return;
    }

    patientsGrid.innerHTML = filtered
      .map(
        (p) => `
        <article class="card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="badge ${p.estado === "Estable" ? "badge-active" : "badge-warn"}">${p.estado}</span>
            <small>${p.codigo}</small>
          </div>
          <h3>${p.nombre} · ${p.especie}</h3>
          <p><strong>Raza:</strong> ${p.raza} (${p.edad})</p>
          <p><strong>Tutor:</strong> ${p.tutor}</p>
          <a href="detalle.html?id=${p.id}" class="btn btn-primary">Ver expediente clínico</a>
        </article>
      `
      )
      .join("");
  }

  searchInput?.addEventListener("input", renderPatients);
  speciesFilter?.addEventListener("change", renderPatients);
  statusFilter?.addEventListener("change", renderPatients);
  renderPatients();
}

// Lógica Pantalla 3: Detalle de expediente clínico
const patientNameEl = document.getElementById("patientName");
if (patientNameEl) {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;
  const patient = PACIENTES.find((p) => p.id === id) || PACIENTES[0];

  document.getElementById("patientCode").textContent = patient.codigo;
  patientNameEl.textContent = `${patient.nombre} (${patient.especie})`;
  document.getElementById("patientBreed").textContent = `${patient.especie} · ${patient.raza}`;
  document.getElementById("patientAge").textContent = patient.edad;
  document.getElementById("patientOwner").textContent = patient.tutor;
  document.getElementById("patientPhone").textContent = patient.telefono;
  document.getElementById("patientAllergies").textContent = patient.alergias;
  document.getElementById("vitalWeight").textContent = patient.peso;
  document.getElementById("vitalTemp").textContent = patient.temperatura;
  document.getElementById("vitalHeart").textContent = patient.frecuencia;
  document.getElementById("vitalStatus").textContent = patient.estado;

  const timelineEl = document.getElementById("consultationTimeline");

  function renderTimeline() {
    timelineEl.innerHTML = patient.consultas
      .map(
        (c) => `
        <div class="timeline-item">
          <small><strong>${c.fecha}</strong></small>
          <h4>${c.titulo}</h4>
          <p>${c.detalle}</p>
        </div>
      `
      )
      .join("");
  }

  renderTimeline();

  const noteForm = document.getElementById("newNoteForm");
  noteForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const titleInput = document.getElementById("noteTitle");
    const descInput = document.getElementById("noteDesc");
    const today = new Date().toISOString().split("T")[0];

    patient.consultas.unshift({
      fecha: today,
      titulo: titleInput.value.trim(),
      detalle: descInput.value.trim()
    });

    titleInput.value = "";
    descInput.value = "";
    renderTimeline();
  });
}

// Mejora H1.3 (UX): Atajo de teclado '/' para enfocar el buscador clínico
document.addEventListener("keydown", (event) => {
  const tag = document.activeElement?.tagName;
  if (event.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
    const searchBox =
      document.getElementById("searchInput") ||
      document.getElementById("heroQuery");
    if (searchBox) {
      event.preventDefault();
      searchBox.focus();
    }
  }
});