// The static pages live for the lifetime of the document.
export function watchVisibility(
  element: Element,
  update: (visible: boolean) => void,
) {
  let inView = !("IntersectionObserver" in window);
  const sync = () => update(inView && !document.hidden);
  document.addEventListener("visibilitychange", sync);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      inView = entries[entries.length - 1].isIntersecting;
      sync();
    }).observe(element);
  } else {
    sync();
  }
}
