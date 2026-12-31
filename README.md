<div align="center">

# Crossover 2027

**A New Year countdown written in plain JavaScript.**
A city, fireworks and 2027 made of light, on a single canvas.

<img src="docs/preview.jpg" width="360" alt="2027 and Happy New Year above a city at night, with fireworks and the code that draws them">

</div>

## Run it

Download the repository, open `index.html` in a browser and press play.

## The show

| Second | What happens |
|---|---|
| 0 | Three, two, one |
| 3 | A rocket climbs |
| 4 | The sky bursts in twelve colours |
| 5.6 | 2027 gathers out of light |
| 7.2 | Happy New Year |

## Project

```
index.html          built page, ready to open
src/crossover.js    the show, second by second
src/city.js         how everything is drawn
src/type.js         the lettering, as SVG paths
scripts/build.mjs   builds index.html from src/
assets/             sound
docs/               preview image
```

After editing anything in `src/`, rebuild with Node:

```sh
node scripts/build.mjs
```

## Design

Colours come from Cread Colors. The lettering is drawn from SVG paths, so there is no font to install.

## Music

The show plays a short excerpt of "Abefeholics" by Abefe (`assets/abefe.ogg`). All rights belong to the artist, and the excerpt is not covered by the licence below. Without that file, the show plays `assets/beat.ogg`, a beat made with code.

## Licence

[MIT](LICENSE) © 2026 [Olawale Balo](https://x.com/walebuilds_).
