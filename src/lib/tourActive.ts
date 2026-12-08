const ATTR = "data-tour-active";

export function setTourActive(active: boolean) {
  if (typeof document === "undefined") return;
  if (active) {
    document.documentElement.setAttribute(ATTR, "true");
  } else {
    document.documentElement.removeAttribute(ATTR);
  }
}

export function isTourActive(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.getAttribute(ATTR) === "true";
}
