---
title: Networking
shortTitle: Networking
lead: Let boards exchange messages, and know who said what, and whether it arrived.
order: 9
handbook: "0.2"
---

**In:** two or more devices. **Out:** addressed messages, with a reply and a log.

This handbook covers short wires, small radios and local networks.

## 1. Rules and safety

### Every time

- Join the grounds **before** the signals, with the power off.
- Check that both ends use the same voltage. If not, use a level shifter.
- Use only networks you have permission to use. Do not listen to other people’s traffic.
- Use radio modules that are approved for your country, with the antenna they came with.
- Keep passwords and keys out of your code. See [week 12](../weeks/12-networking.md#keep-secrets-out-of-your-code).

### Choosing a link

| Need | Start with |
| --- | --- |
| Two boards on one bench | UART |
| Several sensors on one board | I2C |
| Fast display or memory | SPI |
| Long or noisy cable | RS-485 or CAN |
| Phone on a battery device | Bluetooth LE |
| Web page, or many devices in a building | Wi-Fi |
| A few bytes over kilometers | LoRa |

A wire is more reliable than a radio. Use a radio when a wire is impossible.

## 2. Critical hazards

### Remote control of real things

> [!CAUTION]
> A message can start a motor while someone’s hand is in it. Anything that moves or heats needs a **local** stop, and must go to a safe state by itself when messages stop arriving.

### Open doors

> [!WARNING]
> A device on a network can be reached by everyone on it. Do not connect a course project directly to the internet. Require a password, or listen only on your own computer. Change every default password.

### Voltage between devices

> [!WARNING]
> Two devices on different supplies can sit at different voltages. Joining them can destroy a port. Measure between their grounds first. If it is not near zero, use an isolated adapter.

## 3. Principles and technique

### Serial: two boards

One board’s transmit goes to the other’s receive (Figure 1).

![Two boards with TX and RX crossed and their grounds joined](figures/networking/uart.svg)

*Figure 1. Crossed data wires, shared ground, same speed.*

### A bus: many devices

On I2C, all devices share two wires (Figure 2). Devices only pull the lines **down**; the resistors pull them up. Without the resistors, nothing works.

![Two bus lines with a pull-up each, and three devices, two of them with addresses](figures/networking/i2c.svg)

*Figure 2. One conversation at a time, started by the chip.*

### Addresses

If everyone hears everything, each message must say who it is for (Figure 3).

![A message for a2 reaches three nodes, and only a2 acts](figures/networking/address.svg)

*Figure 3. The test is that the others do nothing.*

### A good message

- **Plain text first.** You can read it and type it. Change to binary only if you measure a need.
- **One line per message**, so a reader can find the start again after an error.
- **To, from, topic, value.** Add a unit if it is not obvious.
- **Reply** to anything that matters. No reply in time means: try again, a few times, then report it.
- **Same result twice.** `motor 1` is safe to repeat. `toggle` is not.

### When messages stop

Decide what silence means. A receiver should note the time of the last message, and go to its safe state after a set time.

### Check from the bottom

A broken wire looks like a software fault. Start at the voltage (Figure 4).

![Four layers: voltage, bytes, messages and meaning, checked from the bottom up](figures/networking/layers.svg)

*Figure 4. Do not read code until the line moves.*

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| Nothing | Not crossed, or no shared ground | Meter, then logic analyzer |
| Strange characters | Different speeds | Set both; slow down |
| First letters missing | Receiver was not ready | Wait after start; send again |
| Works on the bench, not on a long wire | Slow edges or noise | Lower speed; RS-485 |
| Bus stuck low | A device lost its place | Power everything off and on |
| Radio works alone, not in the crowd | Busy channel | Change channel; send less; use a wire |
| Lost messages now and then | No reply, full buffer | Add replies; read more often |

## 4. Configuration

### The link

| Item | Value |
| --- | --- |
| Type, and voltage | |
| Speed | |
| Wires and pins at each end | |
| Pull-ups: where, and value | |
| Longest cable tested | |
| Time without a message before the safe state | |

### The nodes

| Address | What it is | Listens to | Sends | Safe state |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |

### Tests

1. **Address.** Send to a real node, then to one that does not exist. Log both.
2. **Rubbish.** Send half a line, a wrong word and a very long line. Nothing should crash.
3. **Cut the link.** Unplug it while the load is on. It should become safe by itself.
4. **Count.** Send 1000 numbered messages. How many arrived?
5. **Range.** Move away until it fails. Use it at half that distance or less.

### Record

| Link | Speed | Distance | Sent | Arrived | Date |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |

## 5. Operating checklist

### Before power

- [ ] Voltages match at both ends
- [ ] Grounds are joined, and were close to each other before
- [ ] TX goes to RX, both ways
- [ ] Each bus line has a pull-up
- [ ] No two devices share an address

### First messages

- [ ] The line moves on a meter or analyzer
- [ ] The bytes are readable
- [ ] The right node acts, and the others do not
- [ ] A reply comes back

### Before you rely on it

- [ ] Bad messages are ignored
- [ ] Losing the link makes it safe
- [ ] A stop works without the network
- [ ] It was tested in the room where it will be used

### Before you publish

- [ ] No password or key is in the code, pages or screenshots
- [ ] The message format is written down
