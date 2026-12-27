---
title: Using AI
shortTitle: Using AI
lead: Useful for drafts and explanations. You stay responsible for what gets made.
order: 3
---

You may use AI tools anywhere in this course. One rule goes with that: **say where you used it and how, and be able to explain the result yourself.** If you cannot explain a line of code or a value on your board, you are not finished with it.

## Where it helps

| Job | Keep in mind |
| --- | --- |
| Explaining a datasheet or an error | Ask for the page number, then read it |
| First draft of firmware | Give it the chip, the board, the pins and the library version |
| Scripts for CAD, plotting or file conversion | Easy to check, because you can see the output |
| A second opinion on a schematic | It cannot see your board or measure it |
| Editing text | Keep your own findings and numbers |

## Where it goes wrong

It sounds equally sure when it is right and when it is wrong. The usual errors in this kind of work are:

- a part that exists but does something else, such as an air humidity sensor offered for soil
- pin numbers from a different board
- functions from an old or invented version of a library
- settings for a machine it has never seen
- geometry that looks right and has the wrong size

> [!WARNING]
> Never take machine speeds, chemical ratios, electrical limits or safety advice from a chatbot. Use the data sheet, the toolmaker’s table and your shop.

## Check with something that is not an AI

| It made | Check with |
| --- | --- |
| A board | KiCad’s rules checks, then a 1:1 print and the datasheets |
| Code | The compiler, a small test of each part, then a meter on the pin |
| A model | A caliper on a test print; the slicer’s preview |
| A toolpath | The simulator, then a dry run in air |
| A fact | The original source |

Work in small pieces, and test each one before you ask for the next.

## How to credit it

Write one or two lines on your page:

> Firmware: first draft from [tool and version]; prompt linked below. It read the wrong ADC pin. I rewrote the timing and tested it with a logic analyzer.

Link or paste the prompts that mattered. Do not paste passwords, private data or other people’s unpublished work into an online tool.
