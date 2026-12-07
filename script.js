(() => {
  const header = document.getElementById("site-header");
  const tabs = Array.from(document.querySelectorAll("[data-stage-tab]"));
  const panels = Array.from(document.querySelectorAll("[data-stage-panel]"));
  const caption = document.getElementById("stage-caption");

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  const activateStage = (name) => {
    tabs.forEach((tab) => {
      const selected = tab.dataset.stageTab === name;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", selected ? "true" : "false");
    });

    panels.forEach((panel) => {
      const match = panel.dataset.stagePanel === name;
      panel.hidden = !match;
      panel.classList.toggle("is-active", match);
      if (match && caption && panel.dataset.caption) {
        caption.textContent = panel.dataset.caption;
      }
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activateStage(tab.dataset.stageTab);
    });
  });
})();
