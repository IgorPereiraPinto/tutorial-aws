/*
  Accordion do menu lateral. Todos os grupos que compartilham o mesmo
  data-accordion-group mantêm apenas um painel aberto por vez.
*/
window.Hub = window.Hub || {};

Hub.initAccordion = function initAccordion() {
  const triggers = Array.from(
    document.querySelectorAll(".nav-group__trigger")
  );

  if (triggers.length === 0) {
    return;
  }

  function closeTrigger(trigger) {
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    trigger.setAttribute("aria-expanded", "false");
    if (panel) {
      panel.classList.remove("is-open");
    }
  }

  function openTrigger(trigger) {
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    trigger.setAttribute("aria-expanded", "true");
    if (panel) {
      panel.classList.add("is-open");
    }
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const group = trigger.dataset.accordionGroup;
      const isOpen = trigger.getAttribute("aria-expanded") === "true";

      triggers
        .filter((other) => other.dataset.accordionGroup === group)
        .forEach(closeTrigger);

      if (!isOpen) {
        openTrigger(trigger);
      }
    });
  });
};
