// Use the same figures for the scroll view and the inline reading view.
const walkthrough = document.querySelector("[data-paper-walkthrough]");

if (walkthrough) {
  const steps = Array.from(walkthrough.querySelectorAll("[data-paper-step]"));
  const visual = walkthrough.querySelector("[data-paper-visual]");
  const progress = walkthrough.querySelector("[data-paper-progress]");
  const wideScreen = window.matchMedia("(min-width: 900px) and (min-height: 580px) and (prefers-reduced-motion: no-preference)");
  let activeStep = -1;
  let frame = 0;

  function updateFigure() {
    frame = 0;
    if (!wideScreen.matches) return;

    // Keep the current figure until the next section reaches the reading line.
    const readingLine = window.innerHeight * 0.4;
    const bounds = walkthrough.getBoundingClientRect();
    const distance = Math.max(1, bounds.height - (window.innerHeight - readingLine));
    const fraction = Math.min(1, Math.max(0, (readingLine - bounds.top) / distance));
    progress.style.transform = "scaleX(" + fraction + ")";

    let nextStep = 0;
    for (const [index, step] of steps.entries()) {
      if (step.getBoundingClientRect().top > readingLine) break;
      nextStep = index;
    }

    if (activeStep === nextStep) return;
    steps[activeStep]?.classList.remove("is-current");
    steps[nextStep].classList.add("is-current");
    visual.replaceChildren(steps[nextStep].querySelector("[data-paper-figure]").cloneNode(true));
    activeStep = nextStep;
  }

  function scheduleUpdate() {
    if (wideScreen.matches && !frame) frame = requestAnimationFrame(updateFigure);
  }

  function updateLayout() {
    walkthrough.classList.toggle("is-scroll-view", wideScreen.matches);
    scheduleUpdate();
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  wideScreen.addEventListener("change", updateLayout);
  updateLayout();
}
