import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  
  return (
    <button 
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle light and dark mode"
      className="rounded-md border border-border p-2 hover:opacity-80"
    >
      <Sun className="hiddel size-5 dark:block" />
      <Moon className="size-5 dark:hidden" />
      </button>
  )
}