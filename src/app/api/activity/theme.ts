import { notFound } from "next/navigation"

export const WIDTH = 380
export const HEIGHT = 80

export function generateStaticParams() {
  return [{ theme: [] }, { theme: ["dark"] }]
}

export function isDarkTheme([theme, ...segments]: string[] = []): boolean {
  const dark = theme === "dark"

  if (segments.length > 0 || (theme !== undefined && !dark)) {
    notFound()
  }

  return dark
}

/**
 * A subset of the theme from `src/styles/main.css`.
 */
export function getTheme({
  appearance = "light"
}: {
  appearance: "light" | "dark"
}): string {
  return `
<style>
  :root {
    --color-gray-50: oklch(0.985 0 0);
    --color-gray-100: oklch(0.967 0.001 286.375);
    --color-gray-150: oklch(0.944 0.0025 286.348);
    --color-gray-200: oklch(0.92 0.004 286.32);
    --color-gray-250: oklch(0.896 0.005 286.303);
    --color-gray-300: oklch(0.871 0.006 286.286);
    --color-gray-350: oklch(0.788 0.0105 286.177);
    --color-gray-400: oklch(0.705 0.015 286.067);
    --color-gray-450: oklch(0.629 0.0155 286.003);
    --color-gray-500: oklch(0.552 0.016 285.938);
    --color-gray-550: oklch(0.497 0.0165 285.862);
    --color-gray-600: oklch(0.442 0.017 285.786);
    --color-gray-650: oklch(0.406 0.015 285.796);
    --color-gray-700: oklch(0.37 0.013 285.805);
    --color-gray-750: oklch(0.322 0.0095 285.919);
    --color-gray-800: oklch(0.274 0.006 286.033);
    --color-gray-850: oklch(0.242 0.006 285.959);
    --color-gray-900: oklch(0.21 0.006 285.885);
    --color-gray-950: oklch(0.141 0.005 285.823);

    --color-lime-50: oklch(0.986 0.031 120.757);
    --color-lime-100: oklch(0.967 0.067 122.328);
    --color-lime-200: oklch(0.938 0.127 124.321);
    --color-lime-300: oklch(0.897 0.196 126.665);
    --color-lime-400: oklch(0.841 0.238 128.85);
    --color-lime-500: oklch(0.768 0.233 130.85);
    --color-lime-600: oklch(0.648 0.2 131.684);
    --color-lime-700: oklch(0.532 0.157 131.589);
    --color-lime-800: oklch(0.453 0.124 130.933);
    --color-lime-900: oklch(0.405 0.101 131.063);
    --color-lime-950: oklch(0.274 0.072 132.109);

    --color-rose-50: oklch(0.969 0.015 12.422);
    --color-rose-100: oklch(0.941 0.03 12.58);
    --color-rose-200: oklch(0.892 0.058 10.001);
    --color-rose-300: oklch(0.81 0.117 11.638);
    --color-rose-400: oklch(0.712 0.194 13.428);
    --color-rose-500: oklch(0.645 0.246 16.439);
    --color-rose-600: oklch(0.586 0.253 17.585);
    --color-rose-700: oklch(0.514 0.222 16.935);
    --color-rose-800: oklch(0.455 0.188 13.697);
    --color-rose-900: oklch(0.41 0.159 10.272);
    --color-rose-950: oklch(0.271 0.105 12.094);

    --font-sans: Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";

    --text-2xs: 0.65rem;
    --text-3xs: 0.55rem;
    --text-xs: 0.75rem;
    --text-sm: 0.875rem;
    --text-base: 1rem;
    --text-lg: 1.125rem;
    --text-xl: 1.25rem;
    --text-2xl: 1.5rem;
    --text-3xl: 1.875rem;
    --text-4xl: 2.25rem;
    --text-5xl: 3rem;
    --text-6xl: 3.75rem;
    --text-7xl: 4.5rem;
    --text-8xl: 6rem;
    --text-9xl: 8rem;

    --font-weight-thin: 100;
    --font-weight-extralight: 200;
    --font-weight-light: 300;
    --font-weight-normal: 400;
    --font-weight-medium: 500;
    --font-weight-semibold: 600;
    --font-weight-bold: 700;
    --font-weight-extrabold: 800;
    --font-weight-black: 900;

    --tracking-tighter: -0.05em;
    --tracking-tight: -0.025em;
    --tracking-normal: 0em;
    --tracking-wide: 0.025em;
    --tracking-wider: 0.05em;
    --tracking-widest: 0.1em;

    color-scheme: ${appearance};
    font-family: var(--font-sans);
    font-size: var(--text-base);
  }
</style>`
}
