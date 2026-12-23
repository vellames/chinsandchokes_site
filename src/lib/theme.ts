export type Theme = "light" | "dark";

export const THEME_KEY = "theme";

export const isTheme = (value: unknown): value is Theme => value === "light" || value === "dark";

/** Runs before the first paint, so a reader who picked a theme never sees the other one flash. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
