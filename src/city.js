/**
 * Crossover 2027: sky, city, fireworks and type, drawn on one canvas.
 *
 * Copyright (c) 2026 Olawale Balo (@walebuilds_)
 * SPDX-License-Identifier: MIT
 */

import { WORDS } from "./type.js";

const W = 1080, H = 1920, SHORE = 1050, END = 16;
const C = { crimson: "#fb3d8b", rose: "#fe3e70", coral: "#f55424", orange: "#ff7000", amber: "#f6a100", yellow: "#ffc600", lime: "#88c800", green: "#01c154", emerald: "#00bc84", teal: "#00b8a8", cyan: "#01b4d4", azure: "#00a4f0", blue: "#0084fb", indigo: "#5d6ffb", violet: "#9066fc", purple: "#b054fc", orchid: "#da43ed", magenta: "#e93fce", pink: "#f43ead", gold: "#d4ac1d", white: "#F4F6FF" };
const SOFT = { crimson: "#feb7cc", rose: "#ffb7c1", coral: "#febaa5", orange: "#fec291", amber: "#ffcf79", yellow: "#ffe27b", lime: "#b5ee66", green: "#7aee9f", emerald: "#5cebb9", teal: "#61e6d9", cyan: "#5ce5f9", azure: "#8cd4fe", blue: "#90c2ff", indigo: "#a8bbfb", violet: "#c0b4fd", purple: "#d4adfd", orchid: "#eda7f8", magenta: "#f8a4e7", pink: "#ffa6d6", gold: "#f3d863" };
const canvas = document.querySelector("canvas");
const g = canvas.getContext("2d");
let lights = [];

const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp = (v) => Math.max(0, Math.min(1, v));
const out = (v) => 1 - Math.pow(1 - clamp(v), 3);

function dot(x, y, r, colour, a) {
  if (a <= 0.01) return;
  g.globalCompositeOperation = "lighter";
  g.fillStyle = colour;
  g.globalAlpha = a * 0.16; g.beginPath(); g.arc(x, y, r * 3.2, 0, 7); g.fill();
  g.globalAlpha = a; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
}

function burst(x, y, colour, age, seed, size) {
  if (age < 0 || age > 2.4) return;
  if (age < 0.25) dot(x, y, 14 * (1 - age * 3), C.white, 0.8 - age * 3);
  lights.push({ x, colour, a: clamp(1 - age / 2.4) });
  const n = 170;
  const heart = Object.keys(C).find((f) => C[f] === colour);
  for (let i = 0; i < n; i++) {
    const angle = rnd(seed + i) * Math.PI * 2;
    const speed = (0.3 + 0.7 * Math.sqrt(rnd(seed + i + 500))) * size;
    for (let tail = 0; tail < 5; tail++) {
      const a = age - tail * 0.045;
      if (a < 0) break;
      const d = speed * (1 - Math.exp(-3.1 * a));
      const px = x + Math.cos(angle) * d;
      const py = y + Math.sin(angle) * d + 62 * a * a;
      const twinkle = age > 1.2 ? 0.45 + 0.55 * rnd(seed + i + Math.floor(age * 18)) : 1;
      dot(px, py, 3.1 - tail * 0.45, tail === 0 && age < 0.5 ? C.white : speed < size * 0.66 ? SOFT[heart] : colour, clamp(1.15 - age / 2.3) * (1 - tail * 0.19) * twinkle);
    }
  }
}

function letters(ctx, text, x, y, size, centre = true, widest = Infinity) {
  const [advance, path] = WORDS[text];
  const scale = Math.min(size / 1000, widest / advance);
  ctx.save();
  ctx.translate(centre ? x - (advance * scale) / 2 : x, y + size * 0.35);
  ctx.scale(scale, scale);
  ctx.fill(new Path2D(path));
  ctx.restore();
}

const cache = new Map();
function points(text, size, y, step) {
  const key = text + size;
  if (cache.has(key)) return cache.get(key);
  const c = new OffscreenCanvas(W, size * 1.4);
  const x = c.getContext("2d", { willReadFrequently: true });
  x.fillStyle = "#fff";
  letters(x, text, W / 2, c.height / 2, size, true, 980);
  const data = x.getImageData(0, 0, W, c.height).data;
  const list = [];
  for (let py = 0; py < c.height; py += step)
    for (let px = 0; px < W; px += step)
      if (data[(py * W + px) * 4 + 3] > 140) list.push([px, py - c.height / 2 + y]);
  cache.set(key, list);
  return list;
}

export const city = {
  skyline(t) {
    lights = this.last || [];
    const night = g.createLinearGradient(0, 0, 0, H);
    night.addColorStop(0, "#02040A"); night.addColorStop(0.5, "#0A1330"); night.addColorStop(0.56, "#060B18"); night.addColorStop(1, "#02040A");
    g.fillStyle = night; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 170; i++) dot(rnd(i) * W, rnd(i + 9) * 850, 0.6 + rnd(i + 3), C.white, 0.25 + 0.25 * Math.sin(t * 2 + i));
    const glass = [SOFT.amber, SOFT.amber, SOFT.yellow, SOFT.azure, SOFT.teal, SOFT.violet, SOFT.pink];
    const windows = (x, top, w, seed, a) => {
      for (let wy = top + 10; wy < SHORE - 52; wy += 17)
        for (let wx = x + 7; wx < x + w - 8; wx += 13)
          if (rnd(wx * 3 + wy + seed) > 0.66) { g.fillStyle = glass[Math.floor(rnd(wx + wy + seed) * glass.length)]; g.globalAlpha = a; g.fillRect(wx, wy, 4, 6); }
      g.globalAlpha = 1;
    };
    for (let i = 0, x = -20; x < W; i++) {
      const w = 46 + rnd(i + 340) * 50, h = 150 + rnd(i + 370) * 170;
      g.fillStyle = "#0A1126"; g.fillRect(x, SHORE - 46 - h, w - 4, h + 46); windows(x, SHORE - 46 - h, w - 4, 5, 0.28);
      x += w;
    }
    for (let i = 0, x = 0; x < W; i++) {
      const w = 40 + rnd(i + 40) * 62, h = 50 + Math.pow(rnd(i + 70), 2) * 200, top = SHORE - 46 - h, mid = x + (w - 6) / 2;
      g.fillStyle = "#111D3C"; g.fillRect(x, top, w - 6, h + 46);
      if (i % 4 === 1) { g.beginPath(); g.moveTo(x, top); g.lineTo(mid, top - 34); g.lineTo(x + w - 6, top); g.fill(); }
      if (i % 4 === 3) { g.fillRect(x + 10, top - 16, w - 26, 16); g.fillRect(mid - 1, top - 62, 3, 46); dot(mid, top - 62, 3, C.crimson, Math.sin(t * 6 + i) > 0 ? 1 : 0.15); }
      windows(x, top, w - 6, 0, 0.72);
      x += w;
    }
    const wx = 905, wy = SHORE - 176, wr = 112;
    g.strokeStyle = "#2A3B6B"; g.lineWidth = 3; g.beginPath(); g.arc(wx, wy, wr, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(wx, wy); g.lineTo(wx - 58, SHORE - 40); g.moveTo(wx, wy); g.lineTo(wx + 58, SHORE - 40); g.stroke();
    for (let i = 0; i < 16; i++) {
      const a = t * 0.35 + (i * Math.PI) / 8, px = wx + Math.cos(a) * wr, py = wy + Math.sin(a) * wr;
      g.beginPath(); g.moveTo(wx, wy); g.lineTo(px, py); g.lineWidth = 1; g.stroke();
      dot(px, py, 4, C[["crimson", "amber", "yellow", "green", "teal", "azure", "violet", "pink"][i % 8]], 0.95);
    }
    g.fillStyle = "#1A2850"; g.fillRect(0, SHORE - 40, W, 14);
    for (let x = 20; x < W; x += 84) g.fillRect(x, SHORE - 28, 11, 30);
    for (let x = 40; x < W; x += 112) { g.fillRect(x, SHORE - 82, 3, 42); dot(x + 2, SHORE - 84, 3.4, SOFT.amber, 0.9); }
    for (let i = 0; i < 12; i++) {
      const x = (rnd(i + 200) * W + t * (46 + i * 9) * (i % 2 ? 1 : -1) + W * 4) % W;
      for (let k = 0; k < 4; k++) dot(x - (i % 2 ? 1 : -1) * k * 7, SHORE - 43, 2.6 - k * 0.4, i % 2 ? C.crimson : C.white, 0.9 - k * 0.22);
    }
    g.fillStyle = "#040916"; g.fillRect(0, SHORE, W, 140);
    for (let i = 0; i < 260; i++) {
      const x = rnd(i + 600) * W, y = SHORE + 6 + rnd(i + 900) * 126;
      const near = lights.find((l) => Math.abs(l.x - x + Math.sin(i) * 90) < 130);
      g.fillStyle = near ? near.colour : "#2A3D66";
      g.globalAlpha = (near ? 0.75 * near.a : 0.3) * (0.5 + 0.5 * Math.sin(t * 4 + i));
      g.fillRect(x + Math.sin(t * 2 + i) * 9, y, 12 + rnd(i) * 34, 2.4); g.globalAlpha = 1;
    }
    const bx = 130 + t * 16, by = SHORE + 88 + Math.sin(t * 1.6) * 3;
    g.fillStyle = "#16213F"; g.beginPath(); g.moveTo(bx - 84, by - 6); g.lineTo(bx + 96, by - 6); g.lineTo(bx + 66, by + 18); g.lineTo(bx - 70, by + 18); g.fill();
    g.fillRect(bx - 46, by - 28, 92, 22);
    for (let i = 0; i < 6; i++) { g.fillStyle = SOFT.amber; g.fillRect(bx - 38 + i * 14, by - 21, 7, 8); dot(bx - 60 + i * 24, by - 38 + Math.sin(i * 1.4) * 4, 3, C[["crimson", "yellow", "green", "azure", "violet", "pink"][i]], 0.9); }
    lights = [];
  },

  sign(name, t) {
    const show = [[0.4, 2.9], [9.4, 11.8], [13.6, 16]].find(([a, b]) => t >= a && t < b);
    if (!show) return;
    g.save();
    g.globalAlpha = clamp((t - show[0]) * 3) * clamp((show[1] - t) * 3);
    g.shadowColor = "rgba(2,4,10,.9)"; g.shadowBlur = 24; g.fillStyle = "#FFFFFF";
    letters(g, name, W / 2, 180, 36);
    g.restore();
  },

  tick(number, part) {
    const list = points(String(number), 520, 520, 17);
    const grow = out(part * 3), fade = clamp((1 - part) * 3);
    list.forEach(([x, y], i) => dot(W / 2 + (x - W / 2) * (0.7 + 0.3 * grow), 520 + (y - 520) * (0.7 + 0.3 * grow), 5, SOFT.gold, fade * (0.7 + 0.3 * rnd(i + Math.floor(part * 12)))));
  },

  lift(age, time) {
    if (age > time) return;
    const at = (a) => [W / 2 + Math.sin(a * 14) * 7, SHORE - 60 - out(a / time) * 620];
    for (let i = 0; i < 26; i++) { const a = age - i * 0.014; if (a < 0) break; const [x, y] = at(a); dot(x + (rnd(i) - 0.5) * i, y, 5 - i * 0.16, i < 4 ? C.white : C.yellow, 1 - i / 27); }
  },

  bang(colour, age) {
    const i = Object.keys(C).indexOf(colour);
    const x = 170 + ((i * 7) % 12) * 68, y = 250 + rnd(i + 3) * 430;
    burst(x, y, C[colour], age, i * 1000 + 7, 200 + rnd(i + 11) * 190);
  },

  spell(text, age) {
    if (age < 0) return;
    if (!/^\d+$/.test(text)) {
      const p = out(age / 0.9);
      g.save();
      g.globalAlpha = p; g.fillStyle = "#FFFFFF";
      g.shadowColor = "rgba(2,4,10,.85)"; g.shadowBlur = 28;
      letters(g, text, W / 2, 745 + (1 - p) * 30, 86);
      g.restore();
      return;
    }
    const list = points(text, 400, 470, 11);
    list.forEach(([x, y], i) => {
      const p = out((age - rnd(i) * 0.5) / 1.1);
      if (p <= 0) return;
      const a = rnd(i + 5) * Math.PI * 2, r = 420 * rnd(i + 8);
      const sx = W / 2 + Math.cos(a) * r, sy = 420 + Math.sin(a) * r;
      const shine = 0.72 + 0.28 * Math.sin(age * 5 + x * 0.02 + rnd(i) * 3);
      dot(sx + (x - sx) * p, sy + (y - sy) * p, 4.4, i % 9 === 0 ? C.white : i % 4 === 0 ? SOFT.amber : SOFT.gold, p * shine);
    });
  },

  jolly(colours, age) {
    for (let i = 0; i < 26; i++) {
      const start = i * 0.31;
      burst(110 + rnd(i + 31) * 860, i % 2 ? 90 + rnd(i + 57) * 110 : 915 + rnd(i + 77) * 40, C[colours[i % colours.length]], age - start, 5000 + i * 300, 100 + rnd(i) * 60);
    }
  },
};

const KEY = /^(import|from|const|function|if|return)$/;
function paint(line, x, y) {
  const parts = line.match(/\/\/.*|"[^"]*"|`[^`]*`|\d+(\.\d+)?|[A-Za-z_]+|\s+|./g) || [];
  parts.forEach((p, i) => {
    let colour = "#E6E6E6";
    if (p.startsWith("//")) colour = "#888888";
    else if (p.startsWith('"') || p.startsWith("`")) colour = "#40DC77";
    else if (KEY.test(p)) colour = C.crimson;
    else if (/^\d/.test(p)) colour = C.azure;
    else if (/^[A-Za-z_]/.test(p) && parts[i + 1] === "(") colour = C.violet;
    else if (/^[(){}\[\];,.=<>+\-*%]$/.test(p)) colour = "#888888";
    g.fillStyle = colour; g.fillText(p, x, y); x += g.measureText(p).width;
  });
}

function panel(lines, t) {
  const x = 40, y = 1220, w = 1000, h = 600, row = 36, shown = 14;
  g.fillStyle = "#0C1120"; g.beginPath(); g.roundRect(x, y, w, h, 28); g.fill();
  g.strokeStyle = "#1C2540"; g.lineWidth = 2; g.stroke();
  g.textBaseline = "middle"; g.textAlign = "left";
  ["#FF5F57", "#FEBC2E", "#28C840"].forEach((tone, i) => { g.fillStyle = tone; g.beginPath(); g.arc(x + 36 + i * 28, y + 36, 9, 0, 7); g.fill(); });
  g.fillStyle = "#AEB6CF"; letters(g, "crossover.js", x + 124, y + 37, 28, false);
  const steps = [[0, "import {"], [0.8, "const PALETTE"], [1.6, "city.skyline"], [2.2, "city.tick"], [3, "city.lift"], [4, "city.bang"], [5.6, 'city.spell("2027"'], [7.2, 'city.spell("Happy'], [8, "city.jolly"], [9, 'city.spell("2027"'], [10.5, 'city.spell("Happy'], [12.5, "city.sign"], [13.6, "console.log"], [15, "start(crossover)"]];
  const find = (s) => lines.findIndex((l) => l.includes(s));
  let now = 0, before = 0, since = 0;
  steps.forEach(([at, s], i) => { if (t >= at) { now = find(s); before = i ? find(steps[i - 1][1]) : now; since = t - at; } });
  const top = (n) => Math.max(0, Math.min(lines.length - shown, n - 6));
  const scroll = top(before) + (top(now) - top(before)) * out(since * 2.5);
  g.save(); g.beginPath(); g.rect(x, y + 70, w, h - 84); g.clip();
  g.font = '26px "CommitMono", "SF Mono", Menlo, monospace';
  lines.forEach((line, i) => {
    const ly = y + 96 + (i - scroll) * row;
    if (i === now) { g.fillStyle = "rgba(1,193,84,.16)"; g.fillRect(x + 2, ly - row / 2, w - 4, row); g.fillStyle = C.green; g.fillRect(x + 2, ly - row / 2, 6, row); }
    g.fillStyle = "#4A5474"; g.fillText(String(i + 1).padStart(2, " "), x + 30, ly);
    paint(line, x + 96, ly);
  });
  g.restore();
}

export async function start(show) {
  const source = window.SOURCE;
  const lines = source.trimEnd().split("\n");
  const frame = (t) => {
    show(t); const seen = lights.slice(); city.last = seen; show(t); city.last = [];
    panel(lines, t);
  };
  // Browsers only allow sound after a click.
  const song = new Audio("./assets/abefe.ogg");
  song.loop = true;
  song.addEventListener("error", () => { if (!song.src.endsWith("beat.ogg")) song.src = "./assets/beat.ogg"; });
  frame(11);
  g.fillStyle = "rgba(2,4,10,.55)"; g.fillRect(0, 0, W, H);
  const px = H / (canvas.clientHeight || H);
  g.fillStyle = "#FFFFFF";
  g.beginPath(); g.arc(W / 2, H / 2, 24 * px, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#02040A"; g.strokeStyle = "#02040A"; g.lineJoin = "round"; g.lineWidth = 3 * px;
  g.beginPath(); g.moveTo(W / 2 - 5 * px, H / 2 - 8 * px); g.lineTo(W / 2 + 9 * px, H / 2); g.lineTo(W / 2 - 5 * px, H / 2 + 8 * px); g.closePath(); g.stroke(); g.fill();
  canvas.addEventListener("click", () => {
    const begin = performance.now();
    let heard = true;
    song.play().catch(() => (heard = false));
    const loop = (now) => {
      frame(heard && !song.paused ? song.currentTime % END : ((now - begin) / 1000) % END);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }, { once: true });
}
