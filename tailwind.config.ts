import type { Config } from "tailwindcss";
const v = (n: string) => `rgb(var(--${n}) / <alpha-value>)`;
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    // Warna dibaca dari variabel CSS di globals.css, jadi ganti palet cukup di satu tempat.
    colors: { ink: "#0F172A", mist: v("mist"), line: "#E2E8F0", brand: { DEFAULT: v("brand"), dark: v("brand-dark"), soft: v("brand-soft") }, amber: { accent: v("accent") } },
    fontFamily: { display: ["var(--font-jakarta)", "sans-serif"], sans: ["var(--font-inter)", "sans-serif"] },
  } },
  plugins: [],
};
export default config;
