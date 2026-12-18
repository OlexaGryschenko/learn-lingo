import { useEffect, useState } from 'react';
import styles  from "./ThemeDot.module.css"

const THEMES = [
  { id: 'yellow', color: 'var(--palette-yellow)' },
  { id: 'green', color: 'var(--palette-green)' },
  { id: 'blue', color: 'var(--palette-blue)' },
  { id: 'pink', color: 'var(--palette-pink)' },
  { id: 'peach', color: 'var(--palette-peach)' },
];

export default function ThemeDot() {
  const [themeIndex, setThemeIndex] = useState(() => {
    const saved = localStorage.getItem('theme');
    const idx = THEMES.findIndex((t) => t.id === saved);
    return idx !== -1 ? idx : 0;
  });

  const [previewIndex, setPreviewIndex] = useState(
    () => (themeIndex + 1) % THEMES.length
  );

  useEffect(() => {
    const currentTheme = THEMES[themeIndex].id;
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
  }, [themeIndex]);

  useEffect(() => {
    const timer = setInterval(() => {
      setPreviewIndex((prev) => (prev + 1) % THEMES.length);
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const handleToggle = () => {
  const next = (themeIndex + 1) % THEMES.length;
  setThemeIndex(next);
  setPreviewIndex((next + 1) % THEMES.length);
};

  return (
    <button
      type="button"
      className={styles.dot}
      style={{ backgroundColor: THEMES[previewIndex].color }}
      onClick={handleToggle}
      aria-label={`Change theme (current: ${THEMES[themeIndex].id})`}
      title={`Theme: ${THEMES[themeIndex].id} (click to switch)`}
    />
  );
}