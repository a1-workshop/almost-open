---
title: Week 5 — Electronics design
shortTitle: Board design
week: 5
time: "~10–14 h"
goal: Design a microcontroller board you can make next week; hold your first review.
---

You design a board this week and make it in [week 6](06-electronics-production.md). In weeks 8 and 9 you add a sensor and an output to it. So make it simple, make it debuggable, and leave some pins free.

## What you need

- Week 3: a chip you can already program
- [KiCad](../tools/index.md#electronics-and-test) and a list of the parts you can get
- The smallest trace and gap your process can make: from your lab’s tests, or the board house’s published limits
- A multimeter; a logic analyzer or oscilloscope if you can borrow one
- Process pages: [board milling](../processes/pcb-milling.md), [board house](../processes/board-house.md)
- Handbooks: [electronics design](../handbooks/electronics-design.md), [debugging](../handbooks/debugging.md)

## Concepts

### Three laws

- **Ohm:** `V = I × R`. It sizes resistors.
- **Kirchhoff, current:** what flows into a point flows out of it.
- **Kirchhoff, voltage:** around any loop, the voltages add up to zero. In an LED circuit, the pin’s 3.3 V is shared between the resistor and the LED.

Power is `P = V × I`, and it comes out as heat. A linear regulator turning 5 V into 3.3 V at 200 mA gives off `1.7 V × 0.2 A = 0.34 W`.

### Parts you will use

| Part | What it does | Watch for |
| --- | --- | --- |
| Resistor | Limits current; pulls a pin high or low | Value, and power for larger currents |
| Capacitor | Holds a little charge | Large round ones usually have a plus and a minus |
| Diode, LED | Passes current one way | Direction |
| Regulator | Makes a steady lower voltage | Heat; the capacitors its datasheet asks for |
| MOSFET | A switch driven by a voltage | Must turn on fully at your pin’s voltage |

### Decoupling

Chips draw current in fast gulps. Put a 0.1 µF capacitor right beside **each** chip’s power pins, so the gulp comes from there and not from a long wire. Add a larger one where power enters the board.

### Schematic, then layout

The **schematic** says what connects to what. The **layout** says where the copper goes. Between them are **footprints**, the copper pattern for each real part. Many boards fail because a footprint did not match the part in the bag.

Placement decides whether routing is easy. A tangled ratsnest (the thin lines showing what must connect) means the parts are in the wrong places.

### A board is a mechanical part

It gets pushed, pulled and screwed down. Place mounting holes and connectors before you route. Do not let a connector carry a load: it rips the pads off.

## Steps

### 1. Watch a working board (Group)

Use a finished board running last week’s program.

1. Measure the supply at the chip, not at the USB socket.
2. Capture a serial or I2C signal with a logic analyzer and decode it.
3. With an oscilloscope, look at the supply rail while the board works. It is noisier than you expect.

### 2. Draw the schematic

Draw it yourself; do not start from a downloaded board. Include:

- [ ] A microcontroller you can already program, or a small module that solders to your board
- [ ] A programming connector with labeled pins
- [ ] Power in, a regulator if you need one, and the capacitors above
- [ ] One LED with its resistor, on a pin
- [ ] One button to ground, on another pin
- [ ] A serial header: TX, RX, GND
- [ ] Two or more spare pins brought out to a header, with power and ground beside them

Check the supply range of every part. Never connect a 5 V signal to a 3.3 V pin unless the datasheet allows it.

Run the **electrical rules check**. Fix each error, and mark pins you leave unconnected on purpose.

### 3. Assign and check footprints

Compare every footprint with the datasheet drawing: package, size, and which pin is number 1. Check parts you have never used twice.

### 4. Lay it out

1. Enter your process limits first, under `Board Setup → Design Rules`. If you will mill with a 1/64 in tool and have no measurements yet, start with traces and gaps of 0.41 mm (16 mil), and 0.5 mm around a ground fill.
2. Place mounting holes, then connectors at the edges, then the chip, then its capacitors, then the rest.
3. Route. Keep it on one side if you will mill it: a mill does not plate holes, so each via needs a wire or rivet. A zero-ohm resistor makes a good bridge.
4. Keep traces out from under bare metal, such as header pins and module edges.
5. Fill the unused area with ground.
6. Cut labels into the copper: your name, the version, pin names.
7. Run the **design rules check** until it is clean.

### 5. Check it on paper

Print the board at 1:1 and place the real parts on it. Then leave it overnight, and ask someone else to read it.

### 6. Hold the first review

Use the [first review checklist](../assessment.md#first-review-week-5).

## When it goes wrong

| Symptom | Likely cause |
| --- | --- |
| A part is missing from the layout | The symbol has no footprint |
| Rules check passes, but the mill skips gaps | The rules do not match your tool; see the 0.5 mm note above |
| A servo or sensor dies when plugged in backwards | Three-pin headers survive reversal better with power in the middle |
| A resistor on a finished board reads low | Other parts are in parallel with it; lift one end to measure |

If a script or an AI tool routed your board, KiCad’s own rules check still decides.

## Done when

- [ ] A capture of a signal on a running board is published, with an explanation
- [ ] The schematic and layout are your own, and the KiCad project is linked
- [ ] The electrical check and the design rules check are clean, with your process limits entered
- [ ] The board has an input, an output, a way to communicate and free pins
- [ ] A 1:1 print was checked against the real parts
- [ ] The first review is done, and its fixes are on your list

## Go further

- Simulate the LED circuit in ngspice or Falstad and compare the current with your sum.
- Design a case around the board outline.
- Lay the board out twice, and keep the one with fewer crossings.
