---
title: Machine design and motion
shortTitle: Machine design
lead: Build something that moves where you tell it, repeatably, and stops when you need it to.
order: 8
handbook: "0.2"
---

**In:** one job to do. **Out:** a mechanism that works by hand, then works by itself.

This handbook covers small machines at low voltage: plotters, stages, sorters, light cutters.

## 1. Rules and safety

### Every time

- Nobody works on a machine while it can start. Switch it off **and** unplug it.
- Fit a stop that cuts the motors’ power. It must work even if the program has crashed.
- Decide who gives the order to start, and say it aloud.
- Tie back hair. No gloves, loose sleeves or jewelry near belts and screws.
- Stay with the machine while it runs.

### Before you add a dangerous tool

A pen cannot hurt you while you learn. Adding a spindle, a laser or a heater makes it a different machine. Get your shop’s approval first, with guards, extraction and a new checklist.

## 2. Critical hazards

### Pinching and crushing

> [!CAUTION]
> Belts, gears and lead screws pull fingers in. Even a small lead screw pushes with great force and does not stop when you shout. Cover them, or keep hands outside a marked line.

**If someone is caught:** press the stop and cut the power. Do not run the motor backward unless you are sure which way it will move. Turn it by hand if you can, and get medical help.

### Falling and stored energy

> [!CAUTION]
> A vertical axis may drop when its motor loses power. Rest it on a block before you reach underneath. Springs, stretched belts and raised weights can also move after the power is off.

### Unexpected starts

> [!WARNING]
> A motor may jump when the controller restarts or a cable touches. Software limits do nothing before the machine has found its zero. Keep the motor power off while you load a program.

## 3. Principles and technique

### The force loop

When the tool pushes on the work, the force runs through the frame and back (Figure 1). Everything on that path bends a little. Make it short, thick and closed.

![An open arm with a long path from tool to work, and a closed frame with short paths on both sides](figures/machine-design/loop.svg)

*Figure 1. Draw this loop before you draw the machine.*

### Guide, drive, frame

Each moving axis needs a **guide** that allows only one direction, a **drive** that pushes, and a **frame** that holds both. Put the drive close to the guide. If it pushes far from it, the carriage twists and binds, as a drawer does when you pull one corner.

| Drive | Speed | Force | Holds when off? |
| --- | --- | --- | --- |
| Belt | High | Low | No |
| Lead screw, fine | Low | High | Usually |
| Ball screw | Medium | High | No |
| Rack and pinion | High | Medium | No |

### Accuracy and precision

Precision is how close repeated moves are to each other. Accuracy is how close they are to the truth (Figure 2). Get precision first. A steady error can be corrected with one number; a random one cannot.

![Three targets: a tight group off center, a wide group around the center, and a tight group at the center](figures/machine-design/accuracy.svg)

*Figure 2. Repeat a move ten times before you correct it.*

### Backlash

Play between parts shows up when the direction changes (Figure 3).

![A block in a slot touching one side, then crossing the gap when it reverses](figures/machine-design/backlash.svg)

*Figure 3. The motor turns, and for a moment nothing moves.*

Reduce it with a spring that presses the parts together, or tighter bearings. Or always arrive from the same side.

### Motion

A motor cannot start at full speed with a load. Ramp it (Figure 4).

![Speed rising, holding and falling over time, compared with a start at full speed](figures/machine-design/ramp.svg)

*Figure 4. Lower the acceleration first, then the speed.*

```text
belt:   steps per mm = (steps per turn × microsteps) / (teeth × belt pitch)
screw:  steps per mm = (steps per turn × microsteps) / screw lead

after measuring:
new steps per mm = old steps per mm × commanded distance / measured distance
```

Example: 80 steps/mm, commanded 200 mm, measured 198 mm. The new value is `80 × 200 / 198 = 80.81`.

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| Binds in one place | Guides not parallel | Loosen one, move it through the travel, tighten |
| Same wrong size every time | Steps per mm | Correct with the formula |
| Circles come out with flats | Backlash | Preload; tighter belt |
| Shifts and stays shifted | Lost steps, or a loose pulley screw | Less acceleration; screw on the shaft’s flat |
| Loud at one speed | Resonance | Change the speed; stiffer frame |
| Homing misses sometimes | Loose switch, or electrical noise | Fix it firmly; filter in software |

## 4. Configuration

### The machine

Keep these numbers in **one** settings file, and copy them here.

| Value | X | Y | Z |
| --- | --- | --- | --- |
| Travel | | | |
| Steps per mm | | | |
| Highest speed | | | |
| Acceleration | | | |
| Backlash, measured | | | |
| Which end is home | | | |
| Motor current limit | | | |

### Tests

1. **By hand, no motors.** Full travel, smooth, no flex you can see.
2. **Stop.** Press it while the machine moves. Then crash the program on purpose and press it again.
3. **Switches.** Unplug each limit switch. The machine must act as if it were pressed.
4. **Distance.** Command a long move, measure it, and correct.
5. **Repeat.** Home, move and return ten times. Record the spread.
6. **Load.** Add weight until it loses steps. Then use half of that, or less.

### Record

| Date | Test | Result | Changed |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

### Care of the machine

| When | What |
| --- | --- |
| Before each session | Screws, belts, cables; clear the travel |
| Every few weeks of use | Clean and oil the guides; check the pulley screws |
| After any crash | Check that it is square, then measure distance again |

## 5. Operating checklist

### Before power

- [ ] It moves by hand through its whole travel
- [ ] Tools, hands and cables are clear
- [ ] Belts and screws are covered or marked off
- [ ] The stop is within reach

### First moves

- [ ] The stop has been tested today
- [ ] The switches respond
- [ ] Each axis moves the right way, slowly
- [ ] It homes

### Run

- [ ] Everyone knows it is starting
- [ ] The first run is slow, or without the tool
- [ ] Someone stays with it

### Finish

- [ ] The vertical axis rests on its stop or a block
- [ ] It is switched off and unplugged
- [ ] Changes to the settings are recorded
