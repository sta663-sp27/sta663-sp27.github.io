function setupHomeworkTracks(table) {
  let current, tooltip, pinned, timer;
  let tabbing = false;
  const tracks = new Map();
  for (const segment of table.querySelectorAll(".hw-track")) {
    const id = segment.dataset.track;
    if (!tracks.has(id)) tracks.set(id, []);
    tracks.get(id).push(segment);
  }

  function highlight(active) {
    for (const segment of tracks.get(tooltip.id)) {
      segment.classList.toggle("highlight", active);
      if (segment.hasAttribute("data-related")) {
        const row = segment.closest("tr");
        row.classList.toggle("related-class", active);
        if (active) row.style.setProperty("--related", segment.parentElement.style.getPropertyValue("--hw"));
        else row.style.removeProperty("--related");
      }
    }
  }

  function hide() {
    clearTimeout(timer);
    if (tooltip) {
      highlight(false);
      tooltip.hidden = true;
    }
    current = tooltip = pinned = null;
  }

  function position() {
    const rect = current.getBoundingClientRect();
    const spaceBefore = rect.left - tooltip.offsetWidth - 10;
    const left = spaceBefore >= 10 ? spaceBefore
      : Math.min(rect.right + 10, innerWidth - tooltip.offsetWidth - 10);
    let top = rect.top + (rect.height - tooltip.offsetHeight) / 2;
    if (left < rect.right && left + tooltip.offsetWidth > rect.left) {
      top = rect.bottom + tooltip.offsetHeight + 20 <= innerHeight
        ? rect.bottom + 10
        : rect.top - tooltip.offsetHeight - 10;
    }
    tooltip.style.left = Math.max(10, left) + "px";
    tooltip.style.top = Math.max(10, Math.min(top, innerHeight - tooltip.offsetHeight - 10)) + "px";
  }

  function show(segment) {
    clearTimeout(timer);
    if (current === segment) return;
    hide();
    current = segment;
    tooltip = document.getElementById(segment.dataset.track);
    highlight(true);
    tooltip.hidden = false;
    position();
  }

  function leave() {
    if (!pinned && !current?.querySelector(":focus-visible")) timer = setTimeout(hide, 150);
  }

  for (const segment of table.querySelectorAll(".hw-track")) {
    // Restoring scroll or fragment focus on reload should not open a tooltip.
    segment.addEventListener("pointermove", event => {
      if (!pinned && event.pointerType !== "touch") show(segment);
    });
    segment.addEventListener("pointerleave", leave);
    segment.addEventListener("focusin", () => {
      if (tabbing) show(segment);
    });
    segment.addEventListener("focusout", hide);
    segment.addEventListener("click", () => {
      if (pinned === segment) return hide();
      show(segment);
      pinned = segment;
    });
  }

  for (const tip of document.querySelectorAll(".hw-tip")) {
    tip.addEventListener("pointerenter", () => clearTimeout(timer));
    tip.addEventListener("pointerleave", leave);
  }
  document.addEventListener("keydown", event => {
    if (event.key === "Tab") {
      tabbing = true;
      setTimeout(() => { tabbing = false; }, 0);
    }
    if (event.key === "Escape") hide();
  });
  document.addEventListener("pointerdown", event => {
    if (!event.target.closest(".hw-track, .hw-tip")) hide();
  });
  document.addEventListener("scroll", event => {
    if (!current || event.target === tooltip) return;
    if (current.querySelector(":focus-visible")) position();
    else hide();
  }, true);
  window.addEventListener("resize", hide);
}

document.querySelectorAll(".schedule-tbl").forEach(setupHomeworkTracks);
