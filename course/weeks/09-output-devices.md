---
title: Week 9 — Output devices
shortTitle: Outputs
week: 9
time: "~10–14 h"
goal: Drive a real load from a board you made, and measure the power it uses.
---

A pin gives a few milliamps. Motors, bright lights and speakers want hundreds or thousands. So the pin only controls a **switch**, and the current comes from the supply.

> [!WARNING]
> Stay on low-voltage supplies, never bare mains wiring. Do not look into lasers or high-power LEDs. Switch the supply off when nobody is watching the load, even if it is idle.

## What you need

- A working board you made, with free pins
- An output device, a driver for it, and a supply rated for both
- A multimeter; a bench supply with a current limit is a great help
- For motors, solenoids and relays: a flyback diode
- Process page: [soldering](../processes/soldering.md)
- Handbook: [outputs and power](../handbooks/output-devices.md)

## Concepts

### Choosing an output

| You want | Use | Drive it with |
| --- | --- | --- |
| Text or a small picture | OLED or TFT display | I2C or SPI |
| Many colored lights | Addressable LEDs | One data pin and a strong 5 V supply |
| Sound | Speaker | I2S amplifier |
| An angle | Hobby servo | Pulses from a timer; its own 5 V supply |
| Continuous turning | DC motor | MOSFET (one way) or H-bridge (both ways) |
| A known position | Stepper motor | Stepper driver |
| Speed | Brushless motor | Ready-made speed controller (ESC) |
| A push or a click | Solenoid | MOSFET and diode |

### The MOSFET switch

```text
supply + ───────┬──────────┐
                │          │
              load       diode (stripe toward supply +)
                │          │
                ├──────────┘
                │
              drain
pin ── 220 Ω ─┬─ gate        N-channel, logic-level MOSFET
              │ source
            10 kΩ │
              │   │
              └───┴── GND, shared with the board
```

- The **gate resistor** limits the rush of current from the pin.
- The **10 kΩ pull-down** keeps the load off while the chip starts.
- The **diode** gives a coil’s current somewhere to go when the switch opens. Without it, the voltage spike can kill the MOSFET.
- Pick a **logic-level** part, with its on-resistance listed at your pin’s voltage. A MOSFET that is half on gets hot.

Heat in the MOSFET is `I² × Rds(on)`. At 1 A and 0.05 Ω that is 0.05 W, which is nothing. At 5 A it is 1.25 W, which needs a heat sink.

### PWM

Switching quickly on and off gives a load part of the power. The fraction of time it is on is the **duty cycle**. Half the duty cycle is not half the speed: a motor’s speed also depends on its load.

### The worst case sizes the supply

- A motor draws the most current when it **cannot turn**: `stall current = supply voltage / winding resistance`. A 5 Ω motor on 5 V can draw 1 A.
- Addressable LEDs can draw up to about 60 mA each at full white. Allow for 120 of them: `120 × 0.06 = 7.2 A`. Then measure, because many draw far less.

## Steps

### 1. Measure power (Group)

Run an output device at several settings. Record voltage and current at each, and compute `P = V × I`. Read the current from a bench supply, from a USB meter, or from a meter **in series**.

> [!WARNING]
> A meter set to current is almost a short circuit. Never connect it across a battery or a supply. Move the probe back to the voltage socket when you finish.

### 2. Do the sums first

Write down the load’s worst-case current, the supply’s rating, the driver’s limit and the heat in the driver. If any is close, choose a bigger part now.

### 3. Build the driver onto your board

Solder it, or make a small driver board with proper connectors. Put a small capacitor (0.1 µF) and a large one (100 µF or more) across the load’s supply, close to the switch. Join the grounds.

### 4. Bring it up

1. Power off: check for shorts, and check the diode’s direction.
2. Disconnect the load. Check that the gate voltage follows the code.
3. Set the bench supply’s current limit just above what you expect. Connect the load.
4. Start slow. Feel for heat with the power off.

```python
from machine import Pin, PWM
import time

motor = PWM(Pin(16))
motor.freq(1000)
motor.duty_u16(0)                 # off first

try:
    for percent in (0, 25, 50, 75, 100, 0):
        motor.duty_u16(percent * 65535 // 100)
        print("duty", percent)
        time.sleep(3)             # read the meter now
finally:
    motor.duty_u16(0)             # off, whatever happens
```

### 5. Make it do something

Join it to last week’s sensor: the fan starts when it is warm, the arm lifts when you come near. An input that causes an output is the heart of most final projects.

### 6. Test it with the real load

Before you design around an actuator, make it move the real weight. A servo that moves freely on the bench may not lift the lid.

## When it goes wrong

| Symptom | Check |
| --- | --- |
| Board restarts when the load starts | Supply dips. Use a stronger supply, a larger capacitor or a separate supply |
| Servo stops halfway or shakes | Not enough current |
| Load is on at power-up | No pull-down on the gate |
| MOSFET hot at low current | Not logic-level, or the gate is not reaching full voltage |
| LEDs far from the supply are dim or orange | Voltage drop along the strip; feed power at both ends |
| Motor turns the wrong way | Swap its two wires |

Never plug or unplug a servo or a motor while the power is on. Do not power one through the microcontroller board.

## Done when

- [ ] Power is measured at several settings, and the page shows how
- [ ] An output device works from a board you made, without a breadboard
- [ ] It is more than a single indicator LED
- [ ] The worst-case current and driver heat are worked out
- [ ] The schematic, code and a short video are linked

## Go further

- Drive a motor both ways with an H-bridge.
- Drive many LEDs from few pins with Charlieplexing.
- Find a stepper’s limit: raise the speed until it misses steps, then add weight and find it again.
