
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import "../styles/theme-toggle.css";

const ThemeToggle = () => {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("light", savedTheme === "light");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("light", newTheme === "light");
  };

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle neon-glow"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun />
      ) : (
        <Moon />
      )}
    </button>
  );
};

export default ThemeToggle;
