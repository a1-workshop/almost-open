---
title: Test and debugging
shortTitle: Debugging
lead: Find a fault by measuring, one step at a time, and prove that it is gone.
order: 5
handbook: "0.2"
---

**In:** something that does not work. **Out:** a cause, a fix and a test that shows it.

This handbook covers low-voltage boards and small machines. Never open equipment that plugs into the mains.

## 1. Rules and safety

### Every time

- Stop and look before you touch. Heat, smell and smoke come first: cut the power.
- Change **one** thing at a time, and put it back if it did not help.
- Measure; do not assume. “It should be 3.3 V” is not a measurement.
- Write down each test and its result, including the ones that found nothing.
- Ask for help after 30 minutes without a new fact. Bring your notes.

### Tools and what they can see

| Tool | Shows | Cannot show |
| --- | --- | --- |
| Eyes, magnifier, light | Bridges, missing or turned parts | Bad joints under chips |
| Multimeter | Steady voltage, current, resistance | Anything faster than a blink |
| Logic analyzer | Ones and zeros on many wires, decoded | Weak or noisy voltages |
| Oscilloscope | The real shape of a voltage | The meaning of long messages |
| Serial messages | What the program believes | Whether it is true |

## 2. Critical hazards

### The meter as a short circuit

> [!CAUTION]
> A meter set to **current** is nearly a plain wire. Across a battery or a supply it makes a short, which can burn you or blow the meter’s fuse. Move the red lead back to the voltage socket as soon as you finish.

### The probe as a short circuit

> [!WARNING]
> A probe that slips between two pins joins them. Measure at a test point or a connector where you can. Hold one probe at a time, with the other clipped to ground.

### The oscilloscope’s ground clip

> [!WARNING]
> On most oscilloscopes the ground clip is wired to the building’s earth. Clip it **only** to the circuit’s ground. Anywhere else can short the circuit through the instrument.

### Live tests on things that move

Take the load off before you test a motor’s electronics. Keep a hand on the switch the first time you connect it again.

## 3. Principles and technique

### One round

Debugging is a loop (Figure 1). The step people skip is the prediction: say what the meter will show **before** you look.

![See it, guess one cause, predict, test one thing, write it down, then loop back](figures/debugging/loop.svg)

*Figure 1. A wrong prediction teaches you as much as a right one.*

### Cut the problem in half

Do not start at one end. Measure in the middle, and you rule out half of the system at once (Figure 2).

![A chain from supply to motor, measured first at the chip’s output](figures/debugging/split.svg)

*Figure 2. Six blocks need about three measurements.*

Other ways to halve it:

- **Swap** in a part that is known to be good: cable, board, supply.
- **Go back** to the last version that worked, and add changes one by one.
- **Take away** everything except a blink.

### Connecting a meter

Voltage is measured **across** a part, current **through** it, and resistance with the power **off** (Figure 3).

![A meter across a part for voltage, in line for current, and across an unpowered part for resistance](figures/debugging/meter.svg)

*Figure 3. Three measurements, three ways to connect.*

Measure voltage at the chip’s own pins. The supply can be right at the socket and wrong at the chip.

### Fast faults

A meter averages. A dip of a few thousandths of a second restarts the chip, and the meter never moves (Figure 4). If a board restarts when a load switches on, suspect the supply first.

![A supply line that dips below the restart level when a motor starts](figures/debugging/dip.svg)

*Figure 4. If you have no oscilloscope, try a separate supply for the motor. If the fault goes away, you have found it.*

### Faults that come and go

1. Find what makes it worse: heat, movement, time, a load.
2. Wiggle one wire at a time, with a plastic stick.
3. Cool or warm one part at a time.
4. Log for an hour, with times.

### Reading the result

| You see | Likely cause | Test |
| --- | --- | --- |
| Nothing at all | No supply | Voltage at the chip’s pins |
| Hot part | Short, or a part turned around | Power off; resistance from supply to ground |
| Works when you press on it | Cold joint | Reheat it with flux |
| Works alone, not together | Supply dip, shared pin or shared address | Add parts one at a time |
| Works on USB, not on battery | Voltage too low under load | Measure while it runs |
| Worked yesterday | The last change | Compare versions |

## 4. Configuration

### The bench

| Item | Your shop’s value |
| --- | --- |
| Where the meter, analyzer and oscilloscope are kept | |
| Fuse type for the meter | |
| Supply with a current limit | |
| Boards and cables known to be good | |
| Who to ask | |

### Normal values

Measure these on a board that **works**, and keep them. They are the best debugging tool you will have.

| Point | Unplugged, to ground | Running |
| --- | --- | --- |
| Main supply | | |
| Chip supply | | |
| Reset pin | | |
| Current drawn, idle | | |
| Current drawn, busy | | |

### Debugging log

| Time | What I saw | My guess | Test | Result |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### Practice

Ask a partner to put one harmless fault into a working board while you look away: a pulled wire, a wrong pin number, a swapped TX and RX. Find it with the log. Then trade places.

## 5. Operating checklist

### First

- [ ] Power off if anything is hot, smells or smokes
- [ ] The fault is written in one sentence
- [ ] I can make it happen again

### Unplugged

- [ ] Looked at both sides under a light
- [ ] Direction of chips, diodes and capacitors is right
- [ ] No short from supply to ground

### Powered

- [ ] Supply is right **at the chip**
- [ ] All grounds are connected
- [ ] The programmer sees the chip
- [ ] A blink runs
- [ ] The signal is right at the pin, then at the next block

### After the fix

- [ ] The fault is gone, tested several times
- [ ] Undoing the fix brings it back, if that is safe to try
- [ ] The design file is corrected as well
- [ ] Symptom, cause and fix are in my notes
- [ ] The meter’s leads are back on voltage
