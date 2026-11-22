import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { bg: "var(--bg)", fg: "var(--fg)", mute: "var(--mute)", line: "var(--line)", acc: "var(--acc)", hl: "var(--hl)" },
    fontFamily: { serif: ["var(--f-serif)", "Georgia", "serif"], sans: ["var(--f-sans)", "system-ui", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
