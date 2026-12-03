import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: { brand: { DEFAULT: "#006837", dark: "#004D28", light: "#E6F4EC" } } } },
  plugins: []
} satisfies Config;