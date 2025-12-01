import { useEffect, useState } from "react";
import { copy, hexToHSL } from "@/utils/helpers";
import ThemeGenerator from "@/assets/styles/_base/generator.css?raw";
import type { ColorDefinition, ThemeDefinition } from "@/types/core";

export default function Controller() {
  const [color, setColor] = useState<ColorDefinition>(
    localStorage.getItem("brand-color") || "#e1116f"
  );
  const [theme, setTheme] = useState<ThemeDefinition>(
    (localStorage.getItem("theme") as ThemeDefinition) || "dark"
  );
  const [isCopied, setIsCopied] = useState<boolean>(false);

  function onCopy() {
    copy(ThemeGenerator);
    setIsCopied(true);

    const timer = setTimeout(() => setIsCopied(false), 3000);
    return () => clearTimeout(timer);
  }

  useEffect(() => {
    const { h, s } = hexToHSL(color);

    document.documentElement.style.setProperty("--brand-hue", String(h));
    document.documentElement.style.setProperty(
      "--brand-saturation",
      String(s) + "%"
    );
    localStorage.setItem("brand-color", color);
  }, [color]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <section className="controller-area">
      <div className="hero">
        <h1 className="heading">
          Alwan <br /> Theme Builder
        </h1>
        {[...Array(4)].map((_, i) => (
          <span key={i} className="dot" />
        ))}
      </div>
      <div className="fab-control">
        <div className="color">
          <input
            type="color"
            name="base-color"
            value={color}
            onChange={(e) => setColor(e.currentTarget.value)}
          />
          <div className="info">
            <span className="label">Source color</span>
            <p className="description">Seed color for dynamic</p>
          </div>
        </div>
        <div className="theme">
          <button
            aria-label="light"
            data-active={theme == "dark"}
            onClick={() => setTheme("dark")}>
            <span className="material-symbols-outlined">dark_mode</span>
          </button>
          <button
            aria-label="dark"
            data-active={theme == "light"}
            onClick={() => setTheme("light")}>
            <span className="material-symbols-outlined">light_mode</span>
          </button>
        </div>
      </div>
      <button
        className="fab-copy"
        data-copied={isCopied}
        disabled={isCopied}
        onClick={onCopy}>
        <div className="contents">
          <div className="content">
            <span className="material-symbols-outlined">content_copy</span>
            <span className="label">Copy Code</span>
          </div>
          <div className="content">
            <span className="material-symbols-outlined">check_circle</span>
            <span className="label">Copied</span>
          </div>
        </div>
      </button>
    </section>
  );
}
