import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light');
  const label = light ? 'Switch to dark mode' : 'Switch to light mode';
  const Icon = light ? Moon : Sun;

  function toggleTheme() {
    const theme = light ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('ms-karla-theme', theme);
    } catch {
      // Keep the current theme available if browser storage is disabled.
    }
    setLight(theme === 'light');
  }

  return (
    <button className="icon-button theme-toggle" type="button" aria-label={label} title={label} onClick={toggleTheme}>
      <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
    </button>
  );
}
