/* Ponto de entrada: inicializa os módulos após o carregamento do DOM. */
document.addEventListener("DOMContentLoaded", () => {
  if (!window.Hub) {
    return;
  }

  ["initNavigation", "initAccordion", "initSearch"].forEach((fnName) => {
    if (typeof Hub[fnName] === "function") {
      Hub[fnName]();
    }
  });
});
