// Botones de descarga (según descargas.js) y visor de la galería.
(function () {
  const D = window.DESCARGAS || {};

  function prepararBotones() {
    for (const plat of ["pc", "android"]) {
      const cfg = D[plat] || {};
      document.querySelectorAll('[data-plataforma="' + plat + '"]').forEach((a) => {
        const enPortada = a.closest("#botones-portada") !== null;
        if (!cfg.disponible) {
          a.classList.add("proximamente");
          a.setAttribute("aria-disabled", "true");
          a.querySelector("b").textContent = plat === "pc" ? "PC · Próximamente" : "Android · Próximamente";
          a.removeAttribute("download");
          a.href = enPortada ? "#descargar" : "#";
          if (!enPortada) a.addEventListener("click", (e) => e.preventDefault());
          return;
        }
        a.href = cfg.url;
        if (cfg.url.startsWith("/")) a.setAttribute("download", "");
      });
      if (cfg.tamano) {
        document.querySelectorAll('[data-info="' + plat + '"]').forEach((s) => {
          s.textContent += " · " + cfg.tamano;
        });
      }
    }
    if (D.version) document.querySelectorAll("[data-version]").forEach((e) => (e.textContent = "Versión " + D.version));
    if (D.fecha) document.querySelectorAll("[data-fecha]").forEach((e) => (e.textContent = D.fecha));

    // En un móvil Android, el botón de Android va primero en la portada.
    if (/Android/i.test(navigator.userAgent)) {
      const caja = document.getElementById("botones-portada");
      const and = caja && caja.querySelector(".boton-android");
      if (and) caja.prepend(and);
    }
  }

  function prepararVisor() {
    const visor = document.getElementById("visor");
    if (!visor || typeof visor.showModal !== "function") return;
    const img = visor.querySelector("img");
    document.querySelectorAll(".galeria button").forEach((b) => {
      b.addEventListener("click", () => {
        img.src = b.dataset.img;
        img.alt = b.dataset.alt || "";
        visor.showModal();
      });
    });
    visor.addEventListener("click", (e) => {
      if (e.target === visor) visor.close();
    });
  }

  prepararBotones();
  prepararVisor();
})();
