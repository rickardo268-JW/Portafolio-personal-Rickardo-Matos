document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const toggle = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  const year = document.getElementById("currentYear");
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const backTop = document.getElementById("backToTop");
  const menu = document.getElementById("menu");

  // Muestra automáticamente el año actual.
  if (year) year.textContent = new Date().getFullYear();

  // Usa la preferencia guardada o, si no existe, la del sistema operativo.
  const saved = localStorage.getItem("rickardo-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  function setTheme(theme) {
    const dark = theme === "dark";
    body.classList.toggle("dark", dark);
    if (icon) {
      icon.classList.toggle("fa-moon", !dark);
      icon.classList.toggle("fa-sun", dark);
    }
    if (toggle) {
      toggle.setAttribute("aria-label", dark ? "Activar modo claro" : "Activar modo oscuro");
      toggle.setAttribute("aria-pressed", String(dark));
    }
  }
  setTheme(saved || (prefersDark ? "dark" : "light"));

  toggle?.addEventListener("click", () => {
    const next = body.classList.contains("dark") ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("rickardo-theme", next);
  });

  // Desplazamiento suave y cierre del menú móvil al elegir una sección.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (menu?.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  window.addEventListener("scroll", () => {
    backTop?.classList.toggle("show", window.scrollY > 400);
  }, { passive: true });
  backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Valida los campos en el navegador. No envía los datos a un servidor.
  form?.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      feedback.textContent = "Revisa los campos marcados e inténtalo nuevamente.";
      feedback.className = "mt-3 text-danger";
      return;
    }
    form.classList.add("was-validated");
    feedback.textContent = "¡Formulario validado! Para enviar el mensaje realmente, conecta el formulario a un servidor o servicio de formularios.";
    feedback.className = "mt-3 text-success";
    form.reset();
    form.classList.remove("was-validated");
  });
});
