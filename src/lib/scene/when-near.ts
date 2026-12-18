/** Runs `fn` once `el` comes within `margin` of the viewport; returns a cleanup that also undoes what `fn` returned. */
export function whenNear(el: Element, fn: () => void | (() => void), margin = "600px") {
  let undo: void | (() => void);
  const io = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) { io.disconnect(); undo = fn(); }
  }, { rootMargin: margin });
  io.observe(el);
  return () => { io.disconnect(); if (typeof undo === "function") undo(); };
}
