import { useEffect, useState } from 'react';
import styles from './ThemeDot.module.css';
import { THEMES } from '../../constants/themes';

export default function ThemeDot() {
  const [themeIndex, setThemeIndex] = useState(() => {
    const saved = localStorage.getItem('theme');
    const idx = THEMES.findIndex((t) => t.id === saved);
    return idx !== -1 ? idx : 0;
  });

  useEffect(() => {
    const currentTheme = THEMES[themeIndex].id;
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
  }, [themeIndex]);

  const handleToggle = () => {
    setThemeIndex((prev) => (prev + 1) % THEMES.length);
  };

  return (
    <button
      type="button"
      className={styles.dot}
      onClick={handleToggle}
      aria-label={`Change theme (current: ${THEMES[themeIndex].id})`}
      title={`Theme: ${THEMES[themeIndex].id} (click to switch)`}
    />
  );
}