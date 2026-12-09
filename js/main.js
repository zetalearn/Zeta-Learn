const container = document.getElementById("projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function renderProyectos(filtro = "todos") {
  const filtrados = proyectosZetaLearn.filter((proyecto) => {
    if (filtro === "todos") return true;
    if (filtro === "beta") return proyecto.estado === "beta";
    return proyecto.categoria === filtro;
  });

  container.innerHTML = filtrados
    .map(
      (p) => `
      <article class="project-card">
        <div>
          <span class="status-pill ${p.estado === "beta" ? "status-beta" : "status-prod"}">
            ${p.etiquetaEstado}
          </span>
          <h3>${p.titulo}</h3>
          <p>${p.descripcion}</p>
          <div class="project-stack">
            ${p.stack.map((tech) => `<span>${tech}</span>`).join("")}
          </div>
        </div>
        <div class="hero-actions">
          <a href="${p.demoUrl}" class="btn btn-outline btn-sm">Ver detalles</a>
        </div>
      </article>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProyectos(btn.dataset.filter);
  });
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formStatus.textContent =
    "¡Consulta lista! Conecta este formulario a Formspree, EmailJS o tu propio backend en Node.js.";
  contactForm.reset();
});

renderProyectos();