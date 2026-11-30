// `cssVariable` values must match the tokens CSS reads (`--font-body`, `--font-headings`,
// `--font-mono`). Variable fonts take a weight range string such as `"100 900"`.
import { fontProviders } from "astro/config";

export const siteFonts = [
  {
    name: "Inter",
    cssVariable: "--font-body",
    provider: fontProviders.fontsource(),
    weights: ["100 900"],
    styles: ["normal"],
    subsets: ["latin"],
  },
  {
    name: "Inter",
    cssVariable: "--font-headings",
    provider: fontProviders.fontsource(),
    weights: ["100 900"],
    styles: ["normal"],
    subsets: ["latin"],
  },
  {
    name: "IBM Plex Mono",
    cssVariable: "--font-mono",
    provider: fontProviders.fontsource(),
    weights: [400, 600, 700],
    styles: ["normal"],
    subsets: ["latin"],
    fallbacks: [
      "ui-monospace",
      "SFMono-Regular",
      "Menlo",
      "Consolas",
      "Liberation Mono",
      "DejaVu Sans Mono",
      "monospace",
    ],
    optimizedFallbacks: false,
  },
];
