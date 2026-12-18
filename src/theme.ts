import site from "./content/site.json";
import data from "./content/portfolio.json";

// Site-wide design settings from Pages CMS ("Site design" in site.json, "Colors" in portfolio.json).
type Theme = { fontsUrl?: string; headingFont?: string; bodyFont?: string; menuFont?: string; bodySize?: number; headingCase?: string; radius?: number };
export const theme: Theme = (site as { theme?: Theme }).theme ?? {};

const family = (name: string | undefined, fallback: string) => (name ? `"${name}", ${fallback}` : undefined);

export function applyTheme() {
  const root = document.documentElement.style;
  const set = (key: string, value: string | undefined) => value && root.setProperty(key, value);
  set("--block", family(theme.headingFont, "Impact, sans-serif"));
  set("--serif", family(theme.bodyFont, "Georgia, serif"));
  set("--menu-font", family(theme.menuFont, "Georgia, serif"));
  set("--body-size", theme.bodySize ? `${theme.bodySize}px` : undefined);
  set("--heading-case", theme.headingCase);
  set("--radius", theme.radius !== undefined ? `${theme.radius}px` : undefined);
  const p = data.palette as Record<string, string>;
  set("--bat", p["bat_wing"]);
  set("--espresso", p["espresso_martini"]);
  set("--cane", p["cane_sugar"]);
  set("--secret", p["secret_passage"]);
  if (theme.fontsUrl) {
    let link = document.getElementById("theme-fonts") as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.id = "theme-fonts";
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
    link.href = theme.fontsUrl;
  }
}

// Extra Google Fonts a single project asks for (by family name).
export function loadFonts(names: (string | undefined)[]) {
  names.filter(Boolean).forEach((name) => {
    const id = `font-${name!.replace(/\W+/g, "-")}`;
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(name!).replace(/%20/g, "+")}:ital,wght@0,400;0,600;0,700;1,400&display=swap`;
    document.head.appendChild(link);
  });
}
