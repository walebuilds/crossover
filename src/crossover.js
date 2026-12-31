/**
 * Crossover 2027: the show, second by second.
 *
 * Copyright (c) 2026 Olawale Balo (@walebuilds_)
 * SPDX-License-Identifier: MIT
 */

import { city, start } from "./city.js";

const PALETTE = [
  "crimson", "coral", "amber", "yellow", "lime",
  "green", "teal", "azure", "indigo", "violet",
  "magenta", "pink",
];

const AUTHOR = "@walebuilds_";

function crossover(now) {
  city.skyline(now);

  if (now < 3) city.tick(3 - Math.floor(now), now % 1);
  if (now >= 3) city.lift(now - 3, 1);

  PALETTE.forEach((shade, turn) => {
    city.bang(shade, now - 4 - turn * 0.15);
  });

  if (now > 8) city.jolly(PALETTE, now - 8);

  city.spell("2027", now - 5.6);
  city.spell("Happy New Year", now - 7.2);
  city.sign(AUTHOR, now);
}

console.log(`Created by ${AUTHOR}`);
start(crossover);
