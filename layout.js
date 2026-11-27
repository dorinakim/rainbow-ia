const viewport = document.querySelector(".viewport");
const page = viewport.querySelector(".page");

function fitDesktopLayout() {
  const width = Math.min(1440, Math.max(900, document.documentElement.clientWidth));
  viewport.style.width = `${width}px`;
  page.style.zoom = width / 1440;
}

fitDesktopLayout();
window.addEventListener("resize", fitDesktopLayout);
