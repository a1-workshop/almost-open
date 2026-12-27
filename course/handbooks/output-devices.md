---
title: Output devices and power
shortTitle: Outputs and power
lead: Make something move, light up or sound, with a supply and a driver that can carry it.
order: 7
handbook: "0.2"
---

**In:** a signal from a pin. **Out:** motion, light, heat or sound, and a known power use.

This handbook covers low-voltage loads: motors, servos, lights, speakers and solenoids.

## 1. Rules and safety

### Every time

- Use a supply made for the job, with a fuse or a current limit. Never bare mains wiring.
- Do the sums **before** you connect: current, supply, driver, heat.
- Power off before you plug or unplug a motor, a servo or a strip of lights.
- Fit a switch that cuts the load’s power and works without the program.
- Do not leave a load powered when nobody is there.

### Which driver

| Load | Driver | Watch for |
| --- | --- | --- |
| One LED | The pin and a resistor | Pin limit |
| Strip of addressable LEDs | One data pin; its own 5 V supply | Current at full white |
| DC motor, one direction | MOSFET and diode | Current when blocked |
| DC motor, both directions | H-bridge | Voltage lost in the bridge; heat |
| Servo | Its own 5 V supply | Current when it is pushed |
| Stepper | Stepper driver | Set its current limit first |
| Solenoid, relay | MOSFET and diode | Heats up if held on |
| Speaker | Amplifier | Do not connect it straight to a pin |

## 2. Critical hazards

### Fire and burns

> [!CAUTION]
> A supply strong enough for motors is strong enough to melt a thin wire. Match the wire to the current, put the fuse close to the supply, and insulate every joint. A lithium battery can deliver far more than its label suggests if it is shorted.

If a wire, driver or battery gets hot or smells, cut the power first. Do not pour water on electronics that are still connected.

### Movement

> [!CAUTION]
> Motors start without warning when a program restarts. Keep fingers, hair and sleeves away, and fix the motor to something before its first turn. Take the propeller, blade or arm off until the control works.

### Eyes, ears and flashing

> [!WARNING]
> Do not look into bright LEDs or any laser. Start sound at low volume. Flashing between about 3 and 30 times a second can cause seizures in some people, so avoid it in anything others will see.

## 3. Principles and technique

### The switch

The pin only opens and closes a switch. The load’s current comes from the supply (Figure 1).

![A MOSFET between a load and ground, with gate resistor, pull-down and diode](figures/output-devices/mosfet.svg)

*Figure 1. Each small part prevents one failure.*

| Part | Without it |
| --- | --- |
| 220 Ω at the gate | A rush of current from the pin at each switch |
| 10 kΩ to ground | The load may turn on while the chip starts |
| Diode | A coil’s voltage spike kills the MOSFET |
| Logic-level type | The MOSFET is half on, and gets hot |
| Shared ground | The signal has no meaning to the MOSFET |

A pure LED or heater load does not need the diode. Anything with a **coil** does.

### Part power

Switching quickly on and off gives part of the power (Figure 2). The share of time it is on is the **duty cycle**.

![On-off signals at 25, 50 and 75 percent, with their averages](figures/output-devices/pwm.svg)

*Figure 2. The load feels the average.*

A few hundred Hz suits lights. Motors whine at frequencies you can hear; try higher ones if the driver allows. A servo is different: it reads the **length** of a pulse as an angle.

### Worst case

A motor draws the most current as it starts, or when it is blocked (Figure 3).

![Motor current: high at the start, low while running, high again when blocked](figures/output-devices/stall.svg)

*Figure 3. The label often gives only the running current.*

```text
blocked current   = supply voltage / winding resistance
heat in a MOSFET  = current² × on-resistance
heat in a regulator = (voltage in - voltage out) × current
```

### Two power paths

Give the load its own thick wires from the supply, and the chip its own thin ones. Join the grounds at **one** point, at the supply (Figure 4).

![A supply feeding a regulator and chip by thin wires, and a driver and motor by thick ones](figures/output-devices/power.svg)

*Figure 4. The motor’s current stays out of the sensor’s ground.*

Put 0.1 µF and at least 100 µF across the load’s supply, near the driver. Check the large one’s direction and voltage rating.

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| Board restarts when the load starts | Supply dips | Stronger or separate supply; larger capacitor |
| Load comes on at power-up | No pull-down | Add one at the gate |
| MOSFET too hot to touch | Not logic-level, or too small | Check its on-resistance at your pin’s voltage |
| Motor hums but does not turn | Blocked, or too little power | Free it; higher duty to start |
| Servo shakes | Weak supply | Measure it while the servo is pushed |
| Far end of a light strip is dim | Voltage lost along the strip | Feed both ends |
| Stepper hot while still | Current limit too high | Set it by the driver’s instructions |

## 4. Configuration

### The sums

| Item | Value | Limit | Margin |
| --- | --- | --- | --- |
| Load current, running | | | |
| Load current, worst case | | | |
| Supply | | | |
| Driver | | | |
| Wire and connector | | | |
| Heat in the driver | | | |
| Fuse | | — | — |

If a value is above about 70% of its limit, choose a larger part.

### Measured power

| Setting | Voltage | Current | Power | Hot after 10 minutes? |
| --- | --- | --- | --- | --- |
| Idle | | | | |
| Half | | | | |
| Full | | | | |
| Blocked, one second only | | | | |

### Battery time

```text
hours ≈ battery capacity (mAh) × 0.8 / average current (mA)
```

Example: 2000 mAh at an average of 160 mA gives about 10 hours. Measure the real one.

### Tests

1. **Restart.** Switch the power on ten times. The load must stay off until the program asks.
2. **Program stopped.** Halt the program while the load is on. What happens? Is it safe?
3. **Heat.** Run at full load for as long as you will use it, twice over.
4. **Real weight.** Test an actuator with the real load before you design around it.

## 5. Operating checklist

### Before power

- [ ] Worst-case current is below the limits of supply, driver and wire
- [ ] There is a fuse or a current limit
- [ ] The diode’s stripe faces supply plus
- [ ] The gate has a pull-down
- [ ] Grounds are joined
- [ ] No short from supply to ground

### First power, load disconnected

- [ ] The gate voltage follows the program
- [ ] The output is off during a restart

### First power, load connected

- [ ] The motor is fixed down, and blades or arms are off
- [ ] The current limit is just above what I expect
- [ ] My hand is on the switch
- [ ] It starts slowly, and nothing gets hot

### Finish

- [ ] Power measured and recorded
- [ ] The load is off, and the supply is switched off
- [ ] The battery is unplugged and stored safely
