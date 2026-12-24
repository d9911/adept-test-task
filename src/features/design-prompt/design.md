# Design: a list that is a street

Apply this design to the interface I describe next. If I have not described one yet, ask me what to build. Keep the existing behaviour and texts of the project; change only the presentation. Source: https://github.com/d9911/adept-test-task

## Idea

The data is the illustration. The first screen is a street from edge to edge, and every record of the main list is a house on it. The number that matters most (here, employees) is the number of lit windows, one for one. Opening a house shows the people in its windows. Every action is visible twice: in the table and on the street.

## Colours

| Name | Day | Night | Use |
| --- | --- | --- | --- |
| sky, top | `#6cc4f5` | `#15123f` | first screen |
| sky, horizon | `#d3f0ff` | `#6a3f93` | behind the houses |
| ground | `#eaf1ff` | `#1b1848` | page under the street |
| ink | `#1b1f4a` | `#f6f3ff` | text, outlines |
| road | `#2b2f63` | `#0e0c2c` | strip with the names |
| accent | `#4a3fe0` | `#ffd84a` | main button, focus, checkboxes |
| lit | `#ffe27a` | `#ffd84a` | selected row, always with ink text `#1b1f4a` |

Walls by day: `#ff6a4d #ffb81f #12a58c #6257e8 #ff86b6 #f4f0ff`. At night the same six are darker: `#c04442 #c08327 #0d7472 #4a41ba #b65590 #8f8cc2`, and the windows turn from `#fff3b0` to `#ffd84a`.

Selection looks like light: a selected row is lit in the same yellow as a window.

## Houses

- Flat SVG shapes: a wall, a darker right edge, one of four roofs, a door, a shop with an awning. No outlines, no gradients.
- The colour, the roof and the number of columns come from a hash of the record id, so a record always keeps its house.
- 3 to 5 columns, up to 11 floors. Windows fill from the ground up. Unlit windows appear only on the top floor.

## Sky

- One flat sun or moon and three flat clouds: round puffs on a flat base and a soft wave of a second tone inside the outline. The biggest cloud covers only the lower edge of the sun.

## Language menu

- Two columns in a panel with a 2px ink outline. Every language has a small window with its code; the window of the chosen one is lit.

## Typography

- Unbounded for the headline and section titles, Onest for everything else. Both are SIL OFL with Latin and Cyrillic; host them with the project.
- Headline `clamp(2rem, 5vw, 4.25rem)`, weight 800, tracking -0.03em, at most 17 characters in a line. Section titles 1.375rem, body 1rem, names on the road 0.8125rem. Sentence case.

## Layout

- First screen: name and two controls, headline on the left, the sun or the moon on the right, the street along the bottom edge.
- Below: two tables side by side on the ground without cards, each under one thick line. One column up to 860px.
- Rows of 48px. Cells are editable in place and look like plain text until the pointer or the focus comes.
- Footer: links in a row, then years on the left, the project icon in the centre, the author on the right.

## Motion

- Once on load the houses rise out of the road one after another, 70ms apart, 0.7s each with a small overshoot.
- A new record rises the same way. A house under the pointer stretches by 3.5%.
- Three clouds drift 2.5rem there and back in 24 to 38 seconds. Nothing else moves by itself.

## Accessibility

- The street is a second view for the mouse and touch and is hidden from assistive technology; the tables hold the same data and actions for the keyboard.
- Targets of 44px, visible focus, a name for every control. Reduced motion switches all movement off.
- Deleting shows an undo button for 8 seconds.
