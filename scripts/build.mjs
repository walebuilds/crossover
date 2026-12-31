/**
 * Crossover 2027: joins src/ into index.html, so a double-click works without a server.
 *
 * Copyright (c) 2026 Olawale Balo (@walebuilds_)
 * SPDX-License-Identifier: MIT
 */

import { readFileSync, writeFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const body = (code) => code.replace(/^\/\*\*[\s\S]*?\*\/\s*/, "");

const type = body(read("src/type.js"));
const city = body(read("src/city.js")).replace(/^import .*\n/m, "");
const show = body(read("src/crossover.js"));
const script = [
  `window.SOURCE = ${JSON.stringify(show)};`,
  type.replace(/^export /gm, ""),
  city.replace(/^export /gm, ""),
  show.replace(/^import .*\n/m, ""),
].join("\n");

writeFileSync(
  new URL("../index.html", import.meta.url),
  `<!doctype html>
<!-- Crossover 2027. Copyright (c) 2026 Olawale Balo (@walebuilds_). MIT. Built by scripts/build.mjs. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="author" content="Olawale Balo">
<title>Happy New Year 2027</title>
<style>
html, body { margin: 0; height: 100%; background: #02040A }
canvas { display: block; height: 100vh; max-width: 100%; margin: auto; object-fit: contain; cursor: pointer }
</style>
</head>
<body>
<canvas width="1080" height="1920" role="img" aria-label="Happy New Year 2027 fireworks over a city. Press play."></canvas>
<script type="module">
${script}</script>
</body>
</html>
`,
);
