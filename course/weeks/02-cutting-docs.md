---
title: Week 2 — Site, cutting, and kerf
shortTitle: Cutting & docs
week: 2
time: "~14–18 h, plus shop access"
goal: Publish a reproducible site; vinyl-cut something useful; measure kerf; laser-cut a parametric press-fit kit.
---

Two jobs share this week: the **site as lab notebook**, and **cutting** with numbers from the machine instead of from software defaults.

It is a heavy week. Do it in this order, and stop each task when its time is up: site online, vinyl and laser training, laser tests, one joint that fits, the whole kit, tidy the page.

## What you need

- Week 1: a sketch, a model and a Git repo
- Safety training on the laser and the vinyl cutter
- Calipers, vinyl, transfer tape, and flat sheet stock such as cardboard or plywood your shop allows
- Process pages: [vinyl](../processes/vinyl-cutting.md), [laser](../processes/laser-cutting.md), [press-fit](../processes/parametric-press-fit.md)
- Handbook: [documentation](../handbooks/documentation.md)

## Concepts

### The site is the notebook

A page with only a photograph teaches nobody. Publish the file, the measured numbers, the settings, and what you would change. A static site (plain files, no database) is enough, and it cannot break the way a blog engine can.

Git keeps the history. One commit per working state is the habit to build. A large file stays in the history even after you delete it, so check sizes before you commit.

### Kerf

A laser burns away a strip along its path. The width of that strip is the **kerf**. It widens every slot and narrows every tab, so a slot drawn exactly at the material thickness comes out loose.

```text
kerf  = drawn width - measured width of the piece that falls out
slot that just touches = thickness - kerf
```

A typical laser kerf is about 0.25 mm. Yours depends on material, focus, power, speed and passes. Correct for it in **one** place only: the drawing, the job software or the driver. This course does it in the drawing.

### Clearance and fit

A press-fit joint holds because the parts squeeze each other by a few hundredths of a millimetre. No table can give you that number for your sheet, so you find it with a **clearance ladder**: a row of slots, each a little wider than the last.

## Steps

### 1. Put a site online

1. Make three pages by hand: `index.html` (who you are), `project.html` (the week 1 paragraph and files) and `weeks/week-01.html`. Add one `css/style.css` with readable type and `img { max-width: 100%; }`.
2. Create a repository on a Git host that serves static pages. Push:

   ```bash
   git remote add origin <your repository address>
   git push -u origin main
   ```

3. Open the published address on a different device.
4. Before each commit, look for large files:

   ```bash
   git status
   find . -type f -size +2M -not -path './.git/*'
   ```

5. End every page with a **Sources** section: tools, people, pages, and any [AI help](../topics/ai.md).

### 2. Cut vinyl

1. Draw something you will really stick somewhere: a label, a mask, a simple mark. Avoid tiny closed shapes and hairlines, because they peel off with the waste.
2. Convert text and strokes to paths. Draw a box around the design, so the waste lifts off in one piece.
3. Find the force and speed that cut the film and not the backing. Record them.
4. Cut, weed, transfer. Photograph it before and after weeding.

### 3. Characterize the laser (Group)

1. Test **focus, power and speed** on scrap until a small shape drops out by itself. Do not pry.
2. Measure **kerf** over several cuts at once: cut ten 20 mm squares, push them together in a row, and measure the row. `kerf = (200 - measured) / 10`.
3. Cut a **clearance ladder** centered on `thickness - kerf`. For 3.00 mm sheet and 0.25 mm kerf, draw slots from 2.65 to 2.85 mm in steps of 0.05, then refine around the winner in steps of 0.025. Engrave the size beside each slot.
4. Cut one each of a **finger joint, a slot joint and a snap or wedge**. Note which failed.
5. Publish the table: material, measured thickness, focus, power, speed, passes, kerf, winning slot.

### 4. Make a parametric kit

1. In FreeCAD, make a spreadsheet with these aliases:

   | Alias | Meaning |
   | --- | --- |
   | `thickness` | Measured with calipers, in several places |
   | `kerf` | From the row of squares. Add it to the outside of parts whose finished size matters |
   | `slot` | The drawn width that won the ladder. It already includes kerf, so do not correct it again |

2. Drive every joint from `slot` and `thickness`. Copied shapes with typed-in numbers are not parametric.
3. Add a small relief at inside corners, so they do not crack, and chamfer the ends of tabs.
4. Export DXF. Open it in Inkscape and check: millimetres, closed paths, no dimension lines, no doubled outlines.
5. Cut **one real joint** and assemble it. A real joint can grip in two places, so it may be tighter than the ladder predicted.
6. Cut the kit. Build it in at least two arrangements, then pick it up and shake it.

## When it goes wrong

| Symptom | Likely cause |
| --- | --- |
| Parts drop out at one end of the sheet only | The sheet is not flat; tape or weight it down |
| Cuts through one day and not the next | Dirty lens, or the focus was not reset |
| Joints loose everywhere | Kerf ignored, or corrected in two places |
| Fits one sheet but not the next | Sheets sold at the same size differ; measure and repeat the ladder |
| Job takes ten times too long | Raster (engrave) mode used for a cut |
| Edges cut twice and charred | An offset left the original outline in the file |

## Done when

- [ ] The site is online, describes you and the project, and links the design files
- [ ] Git history is incremental; sources, including AI, are named
- [ ] A vinyl cut is documented with settings and photos
- [ ] The kerf, ladder and joint tests are published with their settings
- [ ] Changing one spreadsheet value changes every slot in the kit
- [ ] The kit goes together in more than one way and holds without glue

## Go further

- Engrave as well as cut, on a separate layer with its own row in the table.
- Add parts that are not flat: flexible (living) hinges, or folds.
- Cut the same file in a second material by changing only the spreadsheet.
