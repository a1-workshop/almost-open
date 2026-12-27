---
title: Week 8 — Input devices
shortTitle: Inputs
week: 8
time: "~8–12 h"
goal: Add a sensor to a board you made, and know what its numbers mean.
---

A sensor turns something physical into a voltage or a message. The work this week is not to get a number, but to know what the number means and how far to trust it. The sensor goes on **your** board, not on a development board.

## What you need

- Week 6: a working board you made, with free pins. If it has none, make a small second board
- One sensor and its datasheet
- A multimeter, and an oscilloscope or logic analyzer
- Process page: [soldering](../processes/soldering.md)
- Handbook: [input devices](../handbooks/input-devices.md)

## Concepts

### Three kinds of signal

| Signal | Example | How you read it |
| --- | --- | --- |
| **On or off** | Button, limit switch | Digital pin with a pull-up |
| **A voltage** | Light, temperature, force | Analog-to-digital converter (ADC) |
| **A message** | Motion, distance, sound chips | I2C, SPI, I2S or UART |

### Switches bounce

Contacts make and break several times in the first few milliseconds. Accept a change only after the pin has stayed the same for 10 to 20 ms.

### The voltage divider

Many analog sensors are resistors that change. Put one in series with a fixed resistor, and read the point between them:

```text
3.3 V ── sensor ──┬── fixed resistor ── GND
                  └── ADC pin

V = 3.3 × fixed / (fixed + sensor)
```

Choose the fixed resistor close to the sensor’s own resistance in the middle of the range you care about. That gives the largest change in voltage.

An ADC with `n` bits reports 0 to `2^n - 1`. A 12-bit converter on 3.3 V moves one count for every 0.8 mV. That does not mean the reading is good to 0.8 mV.

### I2C in brief

Two wires, clock (SCL) and data (SDA), shared by every device. Each line needs one pull-up resistor. Many breakout boards already include them. Each device has an address. If yours is missing, run a **scan**, a short program that tries every address.

### Calibration

A raw count is not a temperature. Measure two known conditions, then draw a line through them:

```text
value = low + (raw - raw_low) × (high - low) / (raw_high - raw_low)
```

Two points are enough if the sensor is linear in your range. Check a third point in the middle to find out.

### Choosing a sensor

| To sense | Consider |
| --- | --- |
| Touch | A copper pad and one pin; keep the wire short, because it senses too |
| Position of a moving part | Limit switch, Hall sensor and magnet, encoder |
| Distance | Time-of-flight sensor, ultrasonic |
| Motion or tilt | Accelerometer, with or without a gyroscope |
| Light | Phototransistor |
| Temperature | Thermistor, digital temperature chip |
| Sound | Digital (I2S) microphone |

## Steps

### 1. Look at raw signals (Group)

1. With an oscilloscope, capture a button bouncing.
2. Measure an analog sensor’s voltage at both ends of its range.
3. Capture an I2C or SPI message, decode it and point out the address.

### 2. Read the datasheet

Note the supply range, the output range, the pins, and what each unused pin does if left unconnected. Some chips stay switched off until one pin is pulled high.

### 3. Connect it to your board

Solder it, or use a proper connector. Add a 0.1 µF capacitor at the sensor’s supply. Support the sensor mechanically, so the solder joints carry no load.

### 4. Read it

```python
from machine import ADC, Pin
import time

adc = ADC(Pin(26))             # your board's ADC pin
average = adc.read_u16()       # MicroPython scales readings to 0-65535
while True:
    raw = adc.read_u16()
    average = (average * 7 + raw) // 8     # smooths noise
    print("%d %d" % (raw, average))
    time.sleep(0.05)
```

### 5. Record and plot it on the computer

Close every other serial monitor. This needs `pyserial`. The port name is typical for Linux; on Windows it looks like `COM3`, and on a Mac like `/dev/cu.usbmodem101`.

```python
import serial

with serial.Serial("/dev/ttyACM0", 115200, timeout=1) as port, open("log.csv", "w") as log:
    log.write("raw,average\n")
    for _ in range(200):
        parts = port.readline().decode(errors="replace").split()
        if len(parts) == 2:
            log.write(",".join(parts) + "\n")
```

### 6. Calibrate

Take readings at two known conditions and check a third. Publish the raw numbers, the formula and the error at the third point.

## When it goes wrong

| Symptom | Check |
| --- | --- |
| Always 0 or always at maximum | Fixed resistor far from the sensor’s value, or a short |
| Changes when your hand comes near | Floating pin, or no shared ground |
| I2C scan finds nothing | Power at the sensor, pull-ups, SDA and SCL swapped |
| Works on its breakout, not on your board | Compare supply pins first |
| Signal stuck at exactly 3.3 V | Data pin touching the supply pin beside it |
| Jumps when a motor runs | Shared ground wire; see [week 13](13-integration.md) |
| Light sensor follows the room lights | Read with your own light on, then off, and use the difference |

## Done when

- [ ] Captures of an analog level and a digital message are published and explained
- [ ] A sensor works on a board you made, without a breadboard
- [ ] A log or plot shows the value changing with the real quantity
- [ ] Calibration points and the remaining error are stated
- [ ] The schematic, code and an explanation of how it works are linked

## Go further

- Make a sensor from copper foil, conductive thread or two printed plates.
- Compare averaging with a median filter on a noisy signal.
- Train a small classifier on data from this board. Try a plain threshold first; it is often enough. Report how often each one is wrong.
