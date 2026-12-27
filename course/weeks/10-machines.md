---
title: Week 10 — Machines
shortTitle: Machines
week: 10
time: "~15–20 h each, in a group"
goal: Build a machine that works by hand, then make it work by itself.
---

A machine here has five parts: a **mechanism** that moves, **actuation** that moves it, **automation** that coordinates the motion, a **function** it performs, and an **interface** for a person.

This is group work. Three to five people suits it. Working alone, build one axis that does one useful job.

## What you need

- Weeks 7 to 9: machining, sensing and driving
- Motors and drivers, bearings, shafts or rails, belts or screws, limit switches
- Somewhere the machine can stay assembled for the week
- Handbook: [machine design](../handbooks/machine-design.md)

## Concepts

### Stiffness and the force loop

When the tool pushes on the work, the force travels through the frame and back to the tool. That path is the **force loop**. Make it short and closed. A long open arm bends, and the tool ends up somewhere the controller does not know about.

### Accuracy, precision, backlash

- **Accuracy:** how close a move is to the true distance.
- **Precision (repeatability):** how close repeated moves are to each other. A machine can be precise and wrong; calibration fixes that.
- **Backlash:** lost motion when the direction reverses. Measure it by reversing a small move and watching the tool, not the motor.

### Drives and guides

| Drive | Good at | Typical use |
| --- | --- | --- |
| Lead screw | Force; slow | Milling, lifting |
| Belt | Speed; less force | Drawing, laser, printing |
| Rack and pinion | Long travel | Large routers |

Choose **one** drive and **one** guide, and finish them. Take up play by pressing bearings lightly against each other (**preload**).

### Lining parts up

- A **kinematic coupling** touches at exactly six points, often three balls in three grooves. It comes apart and goes back to the same place.
- **Elastic averaging** uses many slightly flexible contacts, like the studs on a toy brick. Small errors cancel out.

### Motion sums

```text
belt axis:   steps per mm = (steps per turn × microsteps) / (pulley teeth × belt pitch)
             (200 × 16) / (20 × 2 mm) = 80 steps/mm

belt force:  force = torque / pulley radius
             0.4 N·m / 0.01 m = 40 N, at best and at low speed

CoreXY:      ΔX = (ΔA + ΔB) / 2     ΔY = (ΔA - ΔB) / 2
```

A stepper cannot start at full speed. **Ramp** up, cruise, ramp down. If it is pushed too hard it misses steps, and without a sensor the controller never knows.

## Steps

### 1. Choose one job

Decide what the machine produces, in one sentence. A pen plotter is a good first machine: a pen is cheap and harmless while you learn motion. Study a documented open design before you invent your own.

### 2. Split it up

Give each piece an owner: frame, moving parts, electronics, firmware, interface, documentation. Agree on what passes between them, such as hole patterns, connectors and message formats, **before** anyone builds.

### 3. Prove the risky part

Build the part you are least sure of in cardboard, or with one axis. Do it on day one, and do not leave the vertical axis until last.

### 4. Work it by hand

1. Build the mechanism with no motors.
2. Move it through its full travel by hand. Does it bind? Where does it flex?
3. Measure travel and backlash. Fix them now.

### 5. Actuate it

1. Motor alone, on the bench. Then one axis, with nothing at the end. Then under load.
2. Join mechanisms early. Friction adds up, and a motor that moves each part alone may stall when they are joined.
3. Slot the motor mounting holes, so belts can be tightened.

### 6. Automate it

1. Fit limit switches wired so that a **broken wire reads as pressed**.
2. **Home** the machine: drive slowly into the switch, back off, and call that zero.
3. Command a known distance, measure it, and correct steps per mm.
4. Keep every hardware number in one settings file.
5. Add an interface: home, go, stop, and the position. The software can be written and tested against a simulated machine before the real one exists.

> [!WARNING]
> Fit a stop that cuts the motor power, and put it within reach before the first automatic move. Keep fingers, hair and cables away from belts and screws. Software limits do not work until the machine has homed.

### 7. Show it

Record a one-minute video as soon as it works, before someone takes it apart.

## When it goes wrong

| Symptom | Check |
| --- | --- |
| Misses steps | Speed, then acceleration, then driver current and supply voltage |
| Repeats well but at the wrong size | Steps per mm |
| Drifts a little on every cycle | Loose pulley screw, or missed steps. Home again and compare |
| Different in one direction | Backlash |
| Data errors when motors run | Slow the link down; keep signal and motor wires apart |

## Done when

- [ ] The machine has a mechanism, actuation, automation, a function and an interface
- [ ] It was worked by hand first, and the page shows it
- [ ] Travel, backlash and steps per mm are measured
- [ ] The group page lists who did what, the problems, the parts list and the design files
- [ ] Your own page shows your contribution, and the two pages link to each other
- [ ] A one-minute video shows it doing its job

## Go further

- Home, move and return ten times, and measure the spread.
- Draw an error budget: how much each part of the machine adds to the error at the tool.
- Swap the end effector for one that does a different job.
