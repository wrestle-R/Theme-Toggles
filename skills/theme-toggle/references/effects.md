# The 42 effects

**Time** is the effect's original duration in ms. **Build** tells you whether its easing can change (see step 3 of `SKILL.md`): `clip` and `move` can, `draw` and `steps` can't. **Origin** is where it starts. **Volume** runs from 1 (barely noticed) to 5 (the main event).

## Start from what's on screen

| The project has | Look at first |
| --- | --- |
| Sharp corners, thin rules, lots of data | Curtain, Blinds, Diagonal, Weave |
| A visible grid, cards or tiles | Checker, Dissolve, Domino, Weave |
| Pixel art, monospace type, a terminal | Pixel, Dissolve, Glitch, TV |
| Soft cards and medium corners, a typical SaaS app | Radial, Wave, Focus |
| Pills, blobs, rounded type | Bubbles, Bloom, Ink, Tide |
| Long reading, serif type, wide margins | Focus, Wave, Curtain |
| Photography, film or video | Focus, Iris, TV, Tear, Leaf, Loupe, Polaroid, Diopter |
| Layers, sheets and strong shadows | Stack, Parallax, Zoom |
| A horizontal flow, slides or onboarding | Parallax, Slide, Cube |
| Halftone, print or comic styling | Dots, Tear, Star |
| Hexagons, maps, science or crypto | Hive, Iris, Orbit |
| Sea, weather, drink or wellness | Tide, Drip, Ripple, Wave |
| Clocks, timers, schedules | Sweep, Fan |
| Music, games, launches, nightlife | Glitch, Tunnel, Spiral, Star |
| Dating, gifts, weddings, charity | Heart, Bloom |

This is a place to start, not a lookup. What the product is for can overrule its shapes: a hospital portal with pill buttons still wants Radial, not Bubbles.

## Volume by use

| The toggle sits in | Volume |
| --- | --- |
| A tool people keep open all day, an admin panel, docs | 1 to 2 |
| A consumer app, a blog, a shop | 2 to 3 |
| A landing page, a portfolio | 2 to 4 |
| A game, an event, an experiment | 3 to 5 |

## Catalog

| Effect | What you see | Time | Build | Origin | Volume |
| --- | --- | --- | --- | --- | --- |
| Radial | A circle grows from the button | 550 | clip | press | 2 |
| Curtain | The page opens from a center seam to both sides | 480 | clip | center line | 1 |
| Blinds | Eight horizontal slats open together | 500 | clip | whole page | 2 |
| Diagonal | A straight edge crosses from the top left | 500 | clip | top left | 1 |
| Wave | A soft S-shaped edge crosses from the left | 550 | clip | left | 2 |
| Pixel | A stepped, blocky horizon falls down the page | 500 | clip | top | 3 |
| Weave | Twelve rows slide in from alternating sides | 600 | clip | both sides | 2 |
| Spiral | One coil widens until it fills the page | 750 | clip | center | 4 |
| Heart | A heart appears, beats once, then fills the page | 900 | draw | center | 4 |
| Iris | A turning hexagon opens like a camera shutter | 650 | draw | center | 3 |
| Star | An eight-point star turns as it grows | 700 | draw | center | 4 |
| Sweep | A clock hand wipes once around | 800 | draw | center | 3 |
| Fan | Eight blades open around the center | 700 | draw | center | 3 |
| Dots | Halftone dots swell from left to right | 800 | draw | left | 3 |
| Checker | Half the squares of a board fill, then the rest | 700 | draw | whole page | 3 |
| Hive | Hexagon cells fill outward | 750 | draw | center | 3 |
| Domino | Fourteen columns drop one after another | 700 | draw | top left | 3 |
| Dissolve | Small squares fill in a scattered order | 750 | draw | whole page | 3 |
| Ink | A wobbling blot spreads from the button | 740 | draw | press | 3 |
| Drip | Thick paint runs down the page | 850 | draw | top | 4 |
| Ripple | Rings spread from the button and close up | 800 | draw | press | 3 |
| Bloom | An eight-petal flower turns and opens | 750 | draw | center | 3 |
| Bubbles | Bubbles rise and swell until they join | 850 | draw | bottom | 4 |
| Tide | A rolling waterline rises | 880 | draw | bottom | 3 |
| TV | A bright line widens, then opens to full height | 680 | draw | center | 4 |
| Glitch | Torn horizontal strips jitter across | 560 | draw | left | 5 |
| Tear | A rough rip runs down the middle and widens | 780 | draw | top center | 4 |
| Flip | The page swings in on a side hinge | 650 | draw | side | 4 |
| Slide | The old page lifts, tilts and is tossed aside | 720 | draw | side | 4 |
| Tunnel | Nested frames rush outward with a twist | 760 | draw | center | 5 |
| Parallax | The new page slides over the old one, which drifts back | 1600 | move | side | 3 |
| Cube | Both pages are faces of a turning cube | 960 | move | side | 5 |
| Stack | The old page sinks back and a new sheet covers it | 920 | steps | bottom or top | 4 |
| Focus | One page blurs out as the other sharpens | 680 | steps | whole page | 1 |
| Orbit | The new page swings in around a bottom corner | 900 | move | corner | 5 |
| Zoom | The camera pushes into the button, or pulls out | 760 | move | press | 4 |
| Blink | A curved eyelid shutter closes to a slit, pauses dark, and opens | 880 | steps | center | 4 |
| Leaf | Eight curved shutter blades twist shut to black and spiral open | 980 | steps | center | 4 |
| Loupe | A magnifying glass glides over the blurred old page and settles | 1260 | steps | side | 4 |
| Polaroid | A tilted white-bordered print rises, warms into color and fills the screen | 1280 | steps | bottom | 5 |
| Fracture | Glass shards crack outward from the press and drop away | 1120 | steps | press | 5 |
| Diopter | A rotating split lens sweeps a sharp plane over the blurred old page | 1120 | steps | center | 4 |

## Costs and limits

- **Dissolve, Dots, Hive, Bubbles and Checker** redraw many shapes per frame. Avoid them on pages that are already heavy: maps, large tables, canvases, video.
- **Focus, Loupe, Polaroid and Diopter** blur the full screen. Skip them if the project targets low-end phones.
- **Fracture** redraws 54 shard polygons per frame over the outgoing page. Avoid it on heavy pages or low-end phones.
- **Blink and Leaf** pass through a dark frame before revealing the next theme. Keep them out of tools people toggle often.
- **Parallax** was paced for show. At the 60% limit it takes 960ms, so it never meets a 550ms budget. Use it for showpieces.
- **Cube, Flip, Orbit, Slide, Stack, Tunnel and Zoom** move the whole page. They can make people queasy, so keep them out of tools and reading sites.
- **Glitch and TV** flicker or flash. Keep them out of healthcare, finance and anything made for a broad public.
- **Radial, Ink, Ripple and Zoom** start at the press, so they make the button feel connected. That matters most when the toggle sits in a far corner.
