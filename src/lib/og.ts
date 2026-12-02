import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const font = (p: string) => readFileSync(join(process.cwd(), "node_modules", p));
const fonts = [
  { name: "Inter", data: font("@fontsource/inter/files/inter-latin-400-normal.woff"), weight: 400 as const },
  { name: "Inter", data: font("@fontsource/inter/files/inter-latin-600-normal.woff"), weight: 600 as const },
  { name: "Mono", data: font("@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff"), weight: 400 as const },
];

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

/** Renders a 1200×630 social card PNG in the site's dark style. */
export async function renderOg({ kicker, title, footer }: { kicker: string; title: string; footer: string }) {
  const size = title.length > 70 ? 56 : title.length > 40 ? 68 : 80;
  const tree = h(
    "div",
    {
      width: 1200, height: 630, display: "flex", flexDirection: "column", position: "relative",
      background: "#0b0c0f", color: "#e8e9ec", fontFamily: "Inter",
    },
    [
      // soft accent glow
      h("div", { position: "absolute", top: -260, left: 160, width: 900, height: 520, borderRadius: 9999,
        backgroundImage: "radial-gradient(closest-side, rgba(255,138,76,0.30), rgba(255,138,76,0))" }),
      h("div", { position: "absolute", top: 80, left: 80, right: 80, display: "flex", flexDirection: "column" }, [
        h("div", { fontFamily: "Mono", fontSize: 22, letterSpacing: 2, color: "#ff8a4c", textTransform: "uppercase" }, kicker),
        h("div", { fontSize: size, fontWeight: 600, lineHeight: 1.08, letterSpacing: -2, marginTop: 28, maxWidth: 1000 }, title),
      ]),
      h("div", { position: "absolute", left: 80, right: 80, bottom: 72, display: "flex", justifyContent: "space-between", alignItems: "center" }, [
        h("div", { fontFamily: "Mono", fontSize: 24, color: "#9a9fab" }, footer),
        h(
          "div",
          { display: "flex", width: 64, height: 64, borderRadius: 14, background: "#e8e9ec", color: "#0b0c0f",
            fontFamily: "Mono", fontSize: 24, alignItems: "center", justifyContent: "center" },
          "NS",
        ),
      ]),
    ],
  );
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts });
  return new Resvg(svg).render().asPng();
}
