---
title: Input devices
shortTitle: Input devices
lead: Turn heat, light, touch or movement into a number, and know how far to trust it.
order: 6
handbook: "0.2"
---

**In:** something you want to sense. **Out:** a value in real units, with its error.

This handbook covers small, low-voltage sensors read by a microcontroller.

## 1. Rules and safety

### Every time

- Power off before you connect or remove a sensor.
- Check the sensor’s supply range **and** its output voltage. Some run on 3.3 V but answer at 5 V.
- Tell people when a device records sound, pictures or their movements. Ask first, and store as little as you can.
- Do not use a course sensor to decide anything about health or safety.

### Choosing one

| Question | Why it matters |
| --- | --- |
| What range do I need? | Wider ranges are usually coarser |
| What is the smallest change I care about? | It sets the sensor and the converter |
| How quickly must it follow? | Averaging makes it slower |
| Where will it sit? | Heat from your own board, dirt, light, vibration |
| On or off, a voltage, or a message? | It decides the wiring |

Often the simplest is enough: a switch that says “closed” is more reliable than a distance sensor that says “4 mm”.

## 2. Critical hazards

### Voltage on a pin

> [!WARNING]
> More than the pin’s limit damages the chip, sometimes without any sign until later. Check with a meter before you connect a new sensor. Use a level shifter or a divider if it is too high.

### Sensors on the body

> [!CAUTION]
> Anything with electrodes on skin must run from a **battery only**, with no connection to the mains, a charger or a computer that is plugged in. Do not place electrodes across the chest. Do not present the result as medical.

### Light and sound sources

Some distance sensors use lasers or loud ultrasound. Use modules rated eye-safe, do not remove their covers, and do not aim them at faces.

## 3. Principles and technique

### The chain

A number on the screen has passed through several steps (Figure 1). When it is wrong, find the step.

![World, sensor, circuit, converter and calibration, in a row](figures/input-devices/chain.svg)

*Figure 1. Measure the voltage first, then look at the count.*

### Switches bounce

A contact opens and closes several times before it settles (Figure 2). Accept a change only when it has stayed the same for a while.

![A signal that jumps between 1 and 0 before settling, and the wait before it is accepted](figures/input-devices/bounce.svg)

*Figure 2. One press can look like five.*

```python
from machine import Pin
import time

button = Pin(15, Pin.IN, Pin.PULL_UP)
stable = button.value()
candidate = stable
since = time.ticks_ms()

while True:
    now = time.ticks_ms()
    reading = button.value()
    if reading != candidate:
        candidate = reading          # it moved: start the clock again
        since = now
    elif candidate != stable and time.ticks_diff(now, since) >= 20:
        stable = candidate
        if stable == 0:
            print("pressed")
```

### The divider

Many sensors are resistors that change. In series with a fixed one, they make a voltage (Figure 3). For the same percentage change in the sensor, the voltage moves most when the two are about **equal**.

![A sensor and a fixed resistor in series, and a curve that is steepest where they are equal](figures/input-devices/divider.svg)

*Figure 3. Match the fixed resistor to the middle of the range you care about.*

### Noise

- **Average** several readings for steady noise. It costs speed.
- Take the **middle** of three or five readings to remove single spikes.
- Keep sensor wires short, and away from motors.
- For light, read with your own lamp on, then off, and use the difference. The room cancels out.

### Resolution is not accuracy

A converter may show steps of 0.001 V and still be wrong by 0.05 V. Resolution is the size of the step. Accuracy is the distance from the truth, and only a comparison shows it.

### Calibration

Two known conditions give a line. A third tells you how good it is (Figure 4).

![A line through two known points, and a third point a little off the line](figures/input-devices/calibrate.svg)

*Figure 4. Publish the error, not only the reading.*

For temperature, a stirred mix of ice and water is 0 °C. For distance, use a ruler. For weight, water: 100 ml is 100 g.

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| Stuck at zero or at the top | Short, open wire, or wrong fixed resistor | Measure the voltage at the pin |
| Changes when your hand is near | Floating pin | Pull-up, or a shared ground |
| Drifts upward for minutes | The board warms the sensor | Move it away; wait before you read |
| Jumps when a motor runs | Shared supply or ground | Separate wires; read while it is off |
| Address not found | Power, pull-ups, or SDA and SCL swapped | Scan the bus; measure both lines |
| Right in the lab, wrong outside | Never calibrated there | Calibrate where it will be used |

## 4. Configuration

### The sensor

| Item | From the datasheet | Yours |
| --- | --- | --- |
| Part and package | | |
| Supply range | | |
| Output: range or address | | |
| Time for one reading | | |
| Time to settle after power-on | | |
| Pins that must be tied high or low | | |

### Calibration record

| Known value | How I know it | Raw reading | Date |
| --- | --- | --- | --- |
| Low: | | | |
| High: | | | |
| Check: | | | |

| Result | Value |
| --- | --- |
| Error at the check point | |

### Tests

1. **Still.** Take 100 readings of something that does not change. Record the highest and lowest. That spread is your noise.
2. **Repeat.** Go away from a value and come back to it, five times.
3. **Trouble.** Try a bright light, a warm hand and a running motor, whichever could happen in use.
4. **Unplugged.** Disconnect the sensor. The program should notice and say so.

## 5. Operating checklist

### Before power

- [ ] Supply and output voltages suit my chip
- [ ] The sensor is the right way round
- [ ] It has its own 0.1 µF capacitor
- [ ] Unused pins are connected as the datasheet says

### First reading

- [ ] The voltage at the pin makes sense on a meter
- [ ] The raw count follows when I change the thing
- [ ] It neither starts at zero nor stops at the maximum

### Calibrate

- [ ] Two known points recorded
- [ ] A third point checked, and the error written down
- [ ] Done where the device will be used

### Mount it

- [ ] The solder joints carry no load
- [ ] Wires are fixed, and away from motors
- [ ] The program notices when it is unplugged
