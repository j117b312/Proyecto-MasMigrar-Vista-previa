// Sombra en la cabecera al bajar
const cabecera = document.querySelector("header");
const marca = document.querySelector(".top");

// Aparición suave de secciones y tarjetas
const reducirMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => {
    cabecera.classList.toggle("fijo", !e.isIntersecting);
  }).observe(marca);

  if (!reducirMovimiento) {
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.remove("oculto");
        observador.unobserve(e.target);
      });
    });

    document.querySelectorAll("main .dos > *, main .cards article, main details").forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return; // ya visible
      el.classList.add("oculto", "aparece");
      observador.observe(el);
    });
  }
}

// Solo un desplegable abierto a la vez
const desplegables = document.querySelectorAll("details");
desplegables.forEach((d) =>
  d.addEventListener("toggle", () => {
    if (d.open)
      desplegables.forEach((otro) => {
        if (otro !== d) otro.open = false;
      });
  }),
);
