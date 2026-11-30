import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../webgl/reactiveOrbScene';

interface ThemeToggleProps {
  theme: ThemeMode;
  onChange: (theme: ThemeMode) => void;
}

export function ThemeToggle({ theme, onChange }: ThemeToggleProps) {
  const isDark = theme === 'dark';
  const nextTheme: ThemeMode = isDark ? 'light' : 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={() => onChange(nextTheme)}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      className="inline-flex items-center justify-center w-11 h-11 lg:w-10 lg:h-10 rounded-lg border border-[#DCE2EC]/80 dark:border-[#242D3F]/80 bg-white/85 dark:bg-[#0B0E16]/85 text-[#090B10] dark:text-white hover:border-[#1677FF]/50 hover:text-[#0958D9] dark:hover:text-[#60A5FA] hover:bg-[#F5F7FA] dark:hover:bg-[#151C2C] transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
    >
      {isDark ? (
        <Sun className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Moon className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
      )}
    </button>
  );
}
