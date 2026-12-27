---
title: Handbooks
lead: The plan for turning each subject into a printed manual, and the format to write it in.
---

A week page teaches a subject once. A **handbook** stays beside the machine. It is short, it prints well, and people rely on it when their hands are busy. The aim is one handbook for every subject in this course.

The [process pages](processes/index.md) are the first drafts. They already use the handbook structure, and each one prints with its checklist on a separate page.

These handbooks are **general**. Equipment, materials and rules differ from shop to shop, so they name no machine and leave blanks for local values. A shop that adopts one fills in part 4, adjusts parts 1 and 2 to its own policy, and validates its own copy.

## Status

| Stage | Meaning |
| --- | --- |
| **Planned** | No handbook page yet; the week page covers the subject |
| **Draft** | All five parts are written. Not checked in a shop |
| **Illustrated draft** | Full text, line drawings, tests and record tables. Not checked in a shop |
| **Validated** | One shop has filled it in, followed it on its own equipment and signed it off, with a date |

| Subject | Week | Stage |
| --- | --- | --- |
| [Vinyl cutting](processes/vinyl-cutting.md) | 2 | Illustrated draft |
| [Laser cutting](processes/laser-cutting.md) | 2 | Illustrated draft |
| [Parametric press-fit](processes/parametric-press-fit.md) | 2, 7 | Illustrated draft |
| [FDM printing](processes/fdm-printing.md) | 4 | Illustrated draft |
| [Resin printing](processes/resin-printing.md) | 4 | Illustrated draft |
| [3D scanning](processes/3d-scanning.md) | 4 | Illustrated draft |
| [Board milling](processes/pcb-milling.md) | 6 | Illustrated draft |
| [Board house](processes/board-house.md) | 6 | Illustrated draft |
| [Soldering](processes/soldering.md) | 6 | Illustrated draft |
| [CNC routing](processes/cnc-routing.md) | 7 | Illustrated draft |
| [Molding and casting](processes/molding-casting.md) | 11 | Illustrated draft |
| [Composites](processes/composites.md) | 11 | Illustrated draft |
| [Documentation and version control](handbooks/documentation.md) | 1, 2 | Illustrated draft |
| [Computer-aided design](handbooks/cad.md) | 1 | Illustrated draft |
| [Embedded programming](handbooks/embedded.md) | 3 | Illustrated draft |
| [Electronics design](handbooks/electronics-design.md) | 5 | Illustrated draft |
| [Test and debugging](handbooks/debugging.md) | 5, 6 | Illustrated draft |
| [Input devices](handbooks/input-devices.md) | 8 | Illustrated draft |
| [Output devices and power](handbooks/output-devices.md) | 9 | Illustrated draft |
| [Machine design and motion](handbooks/machine-design.md) | 10 | Illustrated draft |
| [Networking](handbooks/networking.md) | 12 | Illustrated draft |
| [Interfaces](handbooks/interfaces.md) | 12 | Illustrated draft |
| [System integration](handbooks/integration.md) | 13 | Illustrated draft |

Nothing is validated yet. The order to do it in should follow the danger: CNC routing, laser cutting, resin printing, then molding and composites.

## The five parts

| Part | Answers | Contains |
| --- | --- | --- |
| **1. Rules and safety** | May I? | Training, protection, approved and forbidden materials |
| **2. Critical hazards** | What could go badly wrong? | Each serious hazard, how to prevent it, what to do if it happens |
| **3. Principles and technique** | How does it work? | Just enough theory to make good choices, then technique |
| **4. Configuration** | What do I set? | Each setting, what it does, and the value for **this** machine |
| **5. Operating checklist** | What do I do now? | Prepare, set up, run, finish. One page, with checkboxes |

Subjects without a machine keep the same parts. In electronics design, part 4 holds the design rules, and part 5 is the check before you order.

## Writing one

- Use the imperative: “Clamp the work.” Keep sentences short.
- State each rule once, where it is needed. The checklist may repeat it as a reminder.
- Give units with every number, and say which machine and material it belongs to.
- Write button and menu names exactly as the machine shows them, in bold.
- Never invent a number. Leave the blank, and say who can fill it.
- Prefer line drawings to photos. Label the parts a person has to touch.
- Store figures as SVG in `course/processes/figures/<process>/`. Put the image on its own line, then an italic caption that starts with its number.
- Say what each figure shows in its caption, and mention it in the text.

### Callouts

Use three levels, and use them sparingly.

> [!CAUTION]
> Can kill, maim, blind or start a fire, now.

> [!WARNING]
> Can cause serious injury, harm health, or break a rule or a machine.

> [!NOTE]
> Limits or scope: something useful to know that is not a danger.

In Markdown these are `> [!CAUTION]`, `> [!WARNING]` and `> [!NOTE]`.

### A blank page

```text
---
title: <Process>
lead: <One sentence: what it does.>
handbook: "0.1"
---

**In:** <what you bring>. **Out:** <what you leave with>.

## 1. Rules and safety
## 2. Critical hazards
## 3. Principles and technique
## 4. Configuration
## 5. Operating checklist
```

### Printing

Print the page from a browser on US Letter paper. The body is 12 point, so two pages still read well side by side on one sheet.

## Validating one

1. Fill in part 4 at the machine, with the person responsible for it.
2. Have a trained operator follow part 5 exactly, saying aloud anything missing or out of order.
3. Have a newly trained person do the same, under supervision.
4. Compare every rule with the manufacturer’s manual and the shop’s policy.
5. Record the machine, the names, the date and the version. Any later change to a number or a safety rule means doing it again.
