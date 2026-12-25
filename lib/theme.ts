export const THEME_KEY = "theme";
export type Theme = "light" | "dark";

/** Runs before first paint. Dark is the design's default; light is opt-in. */
export const THEME_BOOTSTRAP = `try{if(localStorage.getItem("${THEME_KEY}")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export function toggleTheme() {
  const root = document.documentElement;
  const next: Theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Private mode: the choice still applies to this page.
  }
}
