---
title: Embedded programming
shortTitle: Embedded
lead: Make a small computer sense, act and report, and get it running again when it stops.
order: 3
handbook: "0.2"
---

**In:** a chip, its datasheet and a job to do. **Out:** a program that starts by itself at power-on.

The examples use MicroPython on a small board. Your chip’s datasheet replaces any number here.

## 1. Rules and safety

### Every time

- Unplug the board before you change the wiring.
- Know the supply voltage and the highest voltage a pin accepts. They are not always the same.
- Touch grounded metal before you pick up a bare chip.
- Keep the code in [version control](documentation.md), without passwords.
- Do not let a program control anything dangerous without a stop that works **without** the program.

### Before you use a chip, find these

| In the datasheet | Why |
| --- | --- |
| Pinout | Wrong pins are the most common fault |
| Supply range | Too low is unreliable; too high destroys the chip |
| Highest voltage on a pin | Many 3.3 V chips are damaged by 5 V |
| Current per pin, and for all pins together | See Figure 1 |
| What each pin does during reset | An output may switch on before your code runs |

## 2. Critical hazards

### Too much current

> [!WARNING]
> A pin can light an LED. It cannot run a motor, a relay coil or a strip of lights (Figure 1). Use a [driver](output-devices.md).

![A scale of current: LEDs and signals inside the pin’s limit, motors and speakers far outside it](figures/embedded/limits.svg)

*Figure 1. Look up the limit, then stay well below it.*

### Things that move or heat

> [!CAUTION]
> A program can stop with an output **on**. Set every output to its safe state in the first lines. Add a pull-down resistor to anything that switches power, so that it stays off while the chip starts. Fit a switch that cuts the power by hand.

### Short circuits

A loose wire across the supply can heat a USB cable or a battery. If something smells or feels hot, unplug it first and look afterward.

## 3. Principles and technique

### From file to chip

Several tools stand between your text and the running chip (Figure 2). A blink tests all of them at once.

![Code, build tool, USB or programmer, flash memory and reset, in a row](figures/embedded/load.svg)

*Figure 2. If the blink runs, the fault is in what you added.*

### Inputs need a definite level

A pin connected to nothing reads noise. A **pull-up** resistor gives it a level until the button connects it to ground (Figure 3). So a pressed button reads **0**.

![A pin held high by a pull-up while the button is open, and pulled to ground when it is pressed](figures/embedded/pullup.svg)

*Figure 3. Most chips have a pull-up inside that you turn on in code.*

### Do not wait; check the time

While a program sleeps, it cannot see a button or a message. Keep the loop short, and ask on each pass whether it is time to act (Figure 4).

![A program that sleeps misses a button press, and one with a short loop sees it](figures/embedded/loop.svg)

*Figure 4. Many small passes instead of long waits.*

```python
from machine import Pin
import time

led = Pin(16, Pin.OUT, value=0)          # safe state first
button = Pin(15, Pin.IN, Pin.PULL_UP)

PERIOD = 500                             # milliseconds
last = time.ticks_ms()

while True:
    now = time.ticks_ms()
    if time.ticks_diff(now, last) >= PERIOD:
        last = now
        led.toggle()
    if button.value() == 0:              # checked thousands of times a second
        led.value(1)
```

### Say what you are doing

Print a line at the start with the program’s name and version. Print state changes, not every pass. When a program fails, the last line tells you where to look.

### Grow it in small steps

1. Blink.
2. One input, printed.
3. One output, by hand.
4. Input controls output.
5. Commit. Then the next feature.

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| Computer does not find the board | Cable carries only power | Another cable; then the bootloader button |
| Uploads, then nothing | Wrong board or pin selected | Load the blink |
| Starts from the computer, not from a charger | The program waits for USB, or has the wrong file name | Remove the wait; save it as the file that runs at start |
| Restarts again and again | Supply dips, or a watchdog timer | Measure the supply; print the reset cause |
| Works slowly, misses presses | Long sleeps | Check the time instead |
| Works until you touch it | Floating pin or loose ground | Pull-up; check the ground |

## 4. Configuration

### The board

| Item | From the datasheet, with page | Yours |
| --- | --- | --- |
| Chip and board | | |
| Supply range | | |
| Highest pin voltage | | |
| Current per pin, and total | | |
| How to enter the bootloader | | |

### The pins

Keep this table and the code the same. Put the numbers in **one** place at the top of the program.

| Pin | Name in code | Connected to | Safe state |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |

### The tools

| Item | Yours |
| --- | --- |
| Language, build tool, versions | |
| Command or steps to load it | |
| Serial speed | |

### Tests

1. **Cold start.** Unplug it, wait, plug it in. It should start alone, ten times out of ten.
2. **No computer.** Run it from a charger or battery.
3. **Pulled wire.** Disconnect each input. The outputs should go to a safe state.
4. **Long run.** Leave it running for an hour, and check that it still answers.

## 5. Operating checklist

### Before power

- [ ] Wiring matches the pin table
- [ ] No short between supply and ground
- [ ] The supply voltage is right for this board
- [ ] Nothing dangerous is connected yet

### Load

- [ ] The right board and port are selected
- [ ] A blink loads and runs
- [ ] The program prints its name and version

### Test

- [ ] Each input is seen, one at a time
- [ ] Each output works, one at a time
- [ ] Outputs are safe during reset
- [ ] It starts without the computer

### Finish

- [ ] The version that works is committed
- [ ] The pin table and the code agree
- [ ] No password is in the code
