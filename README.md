# Brain tours and Brain detective

A 3D brain with two guided tours and a detective game: https://joehou329.github.io/brain-tour/

- [Brain tour](https://joehou329.github.io/brain-tour/#brain): the brain from front to back.
- [Playing the piano](https://joehou329.github.io/brain-tour/#piano): what the brain does while playing.
- [Brain detective](https://joehou329.github.io/brain-tour/#detective): five teaching cases, find the damaged place.

A non-commercial learning page, not medical advice. The cases are invented for teaching, not real patients. It is a
modified version of [Planum](https://github.com/JoshuaDuq/planumatlas) by Joshua Duquette (GNU AGPL 3.0 or later, see
`LICENSE` and `NOTICE`).

The source is in `source/`. In a copy of Planum at commit `e571336`:

1. Put `tour.html.txt`, `tour.config.ts.txt` and `tour-cases.ts.txt` in `web/`, without the `.txt`.
2. Apply the changes to Planum's engine from the top folder: `git apply planum-engine.patch.txt`.
3. Put the recordings from `public/piano/` in `web/public/piano/`.
4. In `web/`: `npx vite build --config tour.config.ts --outDir <folder>`.

The brain data keep the terms of their origin: see `models/licenses/` and the
[full references and licences](https://planumatlas.com/docs/reference/references.html).
Piano: Salamander Grand Piano by Alexander Holm, CC BY 3.0.
