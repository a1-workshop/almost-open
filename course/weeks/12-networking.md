---
title: Week 12 — Networking and interfaces
shortTitle: Networking
week: 12
time: "~12–16 h"
goal: Make two nodes exchange addressed messages; write an app a person can use.
---

Two jobs this week. First, boards talk to **each other**. Then a board talks to a **person** who has never seen your code.

## What you need

- Weeks 8 and 9: a board with an input or an output
- A second board to talk to. At least one of the two must be your own
- Python with `pyserial` on your computer
- [Tools for interfaces and networks](../tools/index.md#networks-and-interfaces)
- Handbooks: [networking](../handbooks/networking.md), [interfaces](../handbooks/interfaces.md)

## Concepts

### Why connect things

To put a sensor where the thing is, to do two jobs at once, to keep motor noise away from a sensor, or to replace one part without rebuilding the rest.

### Wired

| Bus | Wires, plus ground | How a device is addressed | Typical use |
| --- | --- | --- | --- |
| UART | 2 (TX, RX) | It is not; you add a name to each message | Two boards |
| I2C | 2 (SCL, SDA) with pull-ups | 7-bit address | Several chips on one board |
| SPI | 3, plus 1 per device | A chip-select wire | Displays, fast sensors |
| RS-485, CAN | 2 (a differential pair) | In the message | Long or noisy runs |

Both ends must share a ground (or follow the bus’s own rules), agree on the voltage and agree on the speed. If several boards share one reply wire, each must keep its transmitter off until it is asked.

### Wireless

| Need | Try |
| --- | --- |
| A web page on the board | Wi-Fi |
| A phone, on a battery | Bluetooth LE |
| Two ESP32 boards, no router | ESP-NOW |
| A tapped card or tag | RFID / NFC |
| Small messages over kilometers | LoRa |

No radio is reliable everywhere. Test yours in the room where you will show it. Radio bands and power limits differ by country, so buy modules made for yours.

### Protocols come in layers

The wire carries bits. Something groups bits into bytes, bytes into messages, and messages into a conversation. When a link fails, start at the bottom: voltage, then bits, then bytes, then meaning.

## Steps

### 1. Agree on a message

Plain text, one line per message, is easy to read and easy to debug:

```text
to from topic value

a2 a1 light 412      a1 reports its sensor to a2
a2 pc motor 1        the computer asks a2 to turn its load on
pc a2 motor 1        a2 confirms
```

### 2. Connect two nodes

Cross the data wires: TX to RX and RX to TX. Join the grounds. Load the same program on both boards, and change the first two lines on each. Node `a1` plugs into the computer and passes messages along.

```python
import select, sys, time
from machine import Pin, UART

ME = "a1"          # "a2" on the other board
GATEWAY = True     # False on the other board

uart = UART(0, baudrate=9600, tx=Pin(0), rx=Pin(1))
load = Pin(16, Pin.OUT, value=0)
usb = select.poll()
usb.register(sys.stdin, select.POLLIN)


def send(line):
    if GATEWAY and line.startswith("pc "):
        print(line)
    else:
        uart.write(line + "\n")


def handle(line):
    parts = line.split()
    if len(parts) != 4:
        return                      # damaged or not ours: ignore it
    to, sender, topic, value = parts
    if to == ME:
        if topic == "motor" and value in ("0", "1"):
            load.value(int(value))
            send("%s %s motor %s" % (sender, ME, value))
    elif GATEWAY:
        send(line)                  # not for us: pass it on


buffer = b""
while True:
    if uart.any():
        buffer += uart.read()
    while b"\n" in buffer:
        raw, buffer = buffer.split(b"\n", 1)
        try:
            handle(raw.decode())
        except UnicodeError:
            pass                    # noise on the line
    if GATEWAY and usb.poll(0):
        handle(sys.stdin.readline())
    time.sleep(0.01)
```

### 3. Prove the addressing

From a serial terminal, send `a2 pc motor 1`, then `a3 pc motor 1`. The first must work. The second must do nothing. Publish the log of both.

### 4. Send a message between two projects (Group)

Agree on the format with someone else first, on paper. Then connect.

### 5. Write the application

Tkinter comes with most Python installs. This window shows the latest message and switches the load:

```python
import tkinter as tk
import serial

port = serial.Serial("/dev/ttyACM0", 115200, timeout=0)
window = tk.Tk()
window.title("Motor")
reading = tk.Label(window, text="waiting", width=30)
reading.pack(padx=20, pady=10)
for name, value in (("On", 1), ("Off", 0)):
    tk.Button(window, text=name,
              command=lambda v=value: port.write(b"a2 pc motor %d\n" % v)).pack(fill="x")

buffer = b""


def check():
    global buffer
    buffer += port.read(1000)
    while b"\n" in buffer:
        line, buffer = buffer.split(b"\n", 1)
        reading.config(text=line.decode(errors="replace").strip())
    window.after(50, check)


check()
window.mainloop()
```

Now make it yours. Show the value in real units, show when the device has gone quiet, and put the action where a stranger will look for it.

### 6. Compare tools (Group)

Try several ways to reach the same device: a serial terminal, a Python window, a web page over Web Serial or WebSocket, a dataflow tool such as Node-RED, an MQTT broker. For each, write one sentence on what it made easy and one on what it made hard.

### 7. Watch a person use it

Hand it to someone and say nothing. Write down the first thing they do wrong, and fix that.

## Keep secrets out of your code

You will publish this firmware, so your Wi-Fi password must not be in it.

1. Put the name and password in their own file, `secrets.h` or `secrets.py`.
2. Add that file to `.gitignore` **before** your first commit. `git check-ignore -v secrets.h` confirms it.
3. Publish a `secrets.example.h` with made-up values.
4. Search your pages, screenshots and logs for the password itself.

If one gets out, change the password. Deleting the line is not enough: the Git history keeps it, and so does a compiled program.

Do not let a stranger on the network run your motor. Make the server listen only on your own computer (`127.0.0.1`), or require a password.

## When it goes wrong

| Symptom | Check |
| --- | --- |
| Nothing arrives | TX to RX crossed, shared ground, same speed |
| Garbage arrives | Baud rate; then a shorter wire or a slower speed |
| Some messages are lost | Buffer overflow while your code sleeps; add a checksum and a reply |
| Board will not join Wi-Fi | Many boards need a 2.4 GHz network. Check the name character by character |
| No usable Wi-Fi | Let the board make its own network |
| Replies get mixed up | Send one request at a time |

## Done when

- [ ] Two nodes exchange messages, and at least one is a board you made
- [ ] A log shows a message reaching one address and being ignored by another
- [ ] A message has passed between two projects
- [ ] An application lets a person read or control a device you made
- [ ] The tool comparison is published
- [ ] The message format and all code are linked, with no passwords in them

## Go further

- Add a checksum, and corrupt a message on purpose.
- Replace the wire with a radio and keep the message format.
- Measure the time from button press to action, and the distance at which it stops working.
