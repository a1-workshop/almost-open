---
title: Week 3 — Embedded programming
shortTitle: Embedded
week: 3
time: "~8–12 h"
goal: Read a datasheet; write a program that senses, acts and communicates.
---

A microcontroller is a small computer that runs one program, from the moment it gets power, on a chip that also holds memory and the circuits that touch the outside world. This week you use a ready-made board. In weeks 5 and 6 you make your own.

## What you need

- A microcontroller development board. The example uses a Raspberry Pi Pico (RP2040); any board you can program is fine
- A USB cable that carries data. Many carry only power
- A button, an LED, a 330 Ω resistor and a breadboard
- [MicroPython, or the Arduino IDE or PlatformIO](../tools/index.md#embedded-programming)
- Handbook: [embedded programming](../handbooks/embedded.md)

## Concepts

### Inside the chip

| Memory | Holds | Survives power off |
| --- | --- | --- |
| Registers | What the current instruction is using | No |
| SRAM | Variables | No |
| Flash | Your program | Yes |
| EEPROM, on some chips | A few saved values, such as a calibration | Yes |

**Peripherals** do the outside work: digital pins (GPIO), analog-to-digital converters (ADC), timers and PWM, and serial ports (UART, I2C, SPI). A program sets one up, then reads or writes it.

### Choosing a chip

| You want | Look at |
| --- | --- |
| The smallest, cheapest board | ATtiny (AVR) |
| A bare chip with USB built in | SAM D11 or D21 |
| Speed, Python, exact timing | RP2040 |
| Wi-Fi or Bluetooth | ESP32 |

Chips that expose their own USB bootloader are the easiest to recover from a bad program.

### Reading a datasheet

A datasheet can run to hundreds of pages. Read five parts, and leave the rest until you need it:

1. **Pinout.** Which physical pin is which, and which are power and ground.
2. **Absolute maximum ratings.** Damage limits, not working values.
3. **Electrical characteristics.** The voltages that count as high and low, and the current a pin can supply.
4. **Clock and reset.** What has to be true for the chip to start.
5. **The one peripheral you will use.**

### Pins have limits

A pin can light a small LED. It cannot run a motor. For an LED, choose a current well under the pin’s limit, then find the resistor:

```text
R = (pin voltage - LED voltage) / current
R = (3.3 V - 2.0 V) / 0.004 A = 325 ohms, so use 330
```

A pin connected to nothing **floats** and reads noise. A **pull-up** resistor holds it high until a button connects it to ground. Most chips have pull-ups inside that you switch on in code.

### Languages

Compiled C or C++ can switch pins many times faster than MicroPython. That rarely matters for a button, and often matters for a waveform. MicroPython lets you try an idea in seconds. When something must be fast or exactly timed, use the chip’s hardware (a timer, PWM, or the RP2040’s programmable I/O) before you change language.

## Steps

### 1. Compare toolchains (Group)

Get a blink running on at least two chip families. For each, record the language, the build tool, how the program gets onto the chip, and how long an edit takes to show up. Alone, compare two languages on one board.

### 2. Read the datasheet

Find the five parts above for your chip. Write down the pin current limit, the logic-high voltage and the supply range, with page numbers.

### 3. Make it do three things

Wire the button from GPIO 15 to ground. Wire GPIO 16 through the 330 Ω resistor to the LED’s long leg, and the short leg to ground.

```python
from machine import Pin
import time

led = Pin(16, Pin.OUT)
button = Pin(15, Pin.IN, Pin.PULL_UP)

count = 0
while True:
    pressed = button.value() == 0      # pull-up: pressed reads 0
    led.value(pressed)                 # act
    print("count=%d pressed=%s" % (count, pressed))   # communicate
    count += 1
    time.sleep(0.2)
```

1. Load it, open the serial monitor and press the button.
2. Change **one** thing at a time until the program is yours. For example, make each press change the blink rate.
3. Make the computer send something back, such as a letter that turns the LED on.

### 4. Look at the signal

Measure the LED pin with a meter in both states. If you have a [logic analyzer](../tools/index.md#electronics-and-test), capture the serial line and decode one byte.

## When it goes wrong

| Symptom | Check |
| --- | --- |
| Board not found | Try another cable; then the bootloader button |
| “Port busy” | Another program holds the port. Close the other serial monitor |
| Uploads, then nothing happens | Wrong board selected, or wrong pin numbers |
| The USB drive ejects itself after copying the MicroPython file | Normal: the board restarted |
| Serial shows garbage | The two ends use different baud rates |
| Button reads at random | No pull-up, or no shared ground |

If you are lost, go back to a blink. If a blink runs, the board, cable and toolchain are fine, and the fault is in what you added.

## Done when

- [ ] The toolchain comparison is recorded
- [ ] Your page quotes the pin current limit, logic levels and supply range, with datasheet page numbers
- [ ] Your program reads an input, drives an output and sends messages
- [ ] The code is linked as text, and borrowed code is credited with what you changed
- [ ] Your page lists the commands or menu steps that build and load it

## Go further

- Write the same program in a second language and measure the fastest pin toggle in each.
- Replace `sleep` with a timer or an interrupt.
- Try your program in a [simulator](../tools/index.md#electronics-and-test) before wiring it. Some simulators ignore current, so they will not warn you about an overloaded pin.
