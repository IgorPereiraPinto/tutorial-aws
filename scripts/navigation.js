/*
  Controle do shell de navegação.
  Abaixo de 1024px o #sidebar funciona como drawer off-canvas, com
  overlay, Escape, clique fora e devolução de foco (comportamento
  preservado da versão anterior).
  A partir de 1024px a icon rail permanente por si só não abre nada:
  o botão de menu (ou o item "Referência" da rail) abre o mesmo
  #sidebar como painel flutuante, controlado por .is-panel-open — uma
  classe própria, nunca combinada com .is-open. O painel usa
  position:fixed, então nunca desloca o main-content.
*/
window.Hub = window.Hub || {};

Hub.initNavigation = function initNavigation() {
  const toggle = document.getElementById("menu-toggle");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebar-overlay");
  const iconRail = document.getElementById("icon-rail");

  if (!toggle || !sidebar || !overlay) {
    return;
  }

  const desktopQuery = window.matchMedia("(min-width: 1024px)");
  const panelTriggers = Array.from(
    document.querySelectorAll('[data-panel-trigger="sidebar"]')
  );

  function isDesktop() {
    return desktopQuery.matches;
  }

  function setTriggersExpanded(expanded) {
    panelTriggers.forEach((trigger) => {
      trigger.setAttribute("aria-expanded", String(expanded));
    });
  }

  /* ---------- Drawer (mobile/tablet) ---------- */

  function openDrawer() {
    sidebar.inert = false;
    sidebar.classList.add("is-open");
    overlay.classList.add("is-visible");
    document.body.classList.add("drawer-open");
    setTriggersExpanded(true);
    sidebar.setAttribute("tabindex", "-1");
    sidebar.focus();
  }

  function closeDrawer({ returnFocus = true } = {}) {
    sidebar.classList.remove("is-open");
    overlay.classList.remove("is-visible");
    document.body.classList.remove("drawer-open");
    setTriggersExpanded(false);
    sidebar.inert = true;
    if (returnFocus) {
      toggle.focus();
    }
  }

  /* ---------- Painel flutuante (desktop) ---------- */

  /* Guarda o botão que abriu o painel para devolver o foco a ele
     especificamente ao fechar, inclusive via Escape ou clique fora
     — não apenas quando o fechamento parte de um clique no próprio
     botão. */
  let panelOpener = toggle;

  function openPanel(opener) {
    panelOpener = opener || toggle;
    sidebar.inert = false;
    sidebar.classList.add("is-panel-open");
    if (iconRail) {
      iconRail.classList.add("is-panel-open");
    }
    setTriggersExpanded(true);
    const firstLink = sidebar.querySelector(".nav-link");
    if (firstLink) {
      firstLink.focus();
    }
  }

  function closePanel({ returnFocus = true } = {}) {
    sidebar.classList.remove("is-panel-open");
    if (iconRail) {
      iconRail.classList.remove("is-panel-open");
    }
    setTriggersExpanded(false);
    sidebar.inert = true;
    if (returnFocus && panelOpener) {
      panelOpener.focus();
    }
  }

  function isPanelOpen() {
    return sidebar.classList.contains("is-panel-open");
  }

  function isDrawerOpen() {
    return sidebar.classList.contains("is-open");
  }

  /* ---------- Acionadores ---------- */

  panelTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      if (isDesktop()) {
        if (isPanelOpen()) {
          closePanel();
        } else {
          openPanel(trigger);
        }
        return;
      }
      if (isDrawerOpen()) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  });

  overlay.addEventListener("click", () => {
    closeDrawer();
  });

  document.addEventListener("click", (event) => {
    if (!isDesktop() || !isPanelOpen()) {
      return;
    }
    const clickedInsidePanel = sidebar.contains(event.target);
    const clickedTrigger = panelTriggers.some((trigger) =>
      trigger.contains(event.target)
    );
    if (!clickedInsidePanel && !clickedTrigger) {
      closePanel({ returnFocus: false });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }
    if (!isDesktop() && isDrawerOpen()) {
      closeDrawer();
      return;
    }
    if (isDesktop() && isPanelOpen()) {
      closePanel();
      return;
    }
    if (
      isDesktop() &&
      document.activeElement &&
      document.activeElement.classList.contains("icon-rail__item")
    ) {
      document.activeElement.blur();
    }
  });

  sidebar.addEventListener("click", (event) => {
    if (!event.target.closest(".nav-link")) {
      return;
    }
    if (!isDesktop() && isDrawerOpen()) {
      closeDrawer({ returnFocus: false });
    } else if (isDesktop() && isPanelOpen()) {
      closePanel({ returnFocus: false });
    }
  });

  desktopQuery.addEventListener("change", () => {
    closeDrawer({ returnFocus: false });
    closePanel({ returnFocus: false });
  });
};
