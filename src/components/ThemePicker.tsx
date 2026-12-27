import { useState } from "preact/hooks";

// Keep this list in step with the themes enabled in global.css.
const themes = ["dark", "light", "coffee", "retro", "lofi"];

export const ThemePicker = () => {
  // Runs in the browser only (client:only), so `document` is available.
  const [theme, setTheme] = useState(document.documentElement.dataset.theme ?? "dark");

  const changeTheme = (next: string) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

  return (
    <select
      class="select select-sm w-36"
      aria-label="Theme"
      value={theme}
      onChange={(e) => changeTheme(e.currentTarget.value)}
    >
      {themes.map((t) => (
        <option value={t}>{t}</option>
      ))}
    </select>
  );
};
