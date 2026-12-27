---
title: Tools
lead: Free software for each job, with the commercial programs you may meet instead.
---

Nothing here is required by name. Learn **one** tool for each job, and learn it well. If your lab uses a commercial program, use that, and keep a copy of your work in an open format.

## Start with these

| Job | Install |
| --- | --- |
| Version control | [Git](https://git-scm.com/) |
| Flat drawing | [Inkscape](https://inkscape.org/) |
| Parametric solid modeling | [FreeCAD](https://www.freecad.org/) |
| Photos | [GIMP](https://www.gimp.org/) |
| Circuit boards (by week 5) | [KiCad](https://www.kicad.org/) |

## Design

| Tool | Best at | Commercial equivalents |
| --- | --- | --- |
| [FreeCAD](https://www.freecad.org/) | Parts with dimensions and joints; toolpaths too | Fusion, SolidWorks, Onshape |
| [OpenSCAD](https://openscad.org/) | Shapes described in a short program | — |
| [CadQuery](https://cadquery.readthedocs.io/) | Precise solids from Python, exported to STEP | — |
| [Blender](https://www.blender.org/) | Sculpted shapes, renders, animation | Rhino, Maya |
| [Inkscape](https://inkscape.org/) | Laser and vinyl files | Illustrator, CorelDRAW |
| [LibreCAD](https://librecad.org/), [QCAD](https://qcad.org/) | 2D technical drawings, DXF | AutoCAD |
| [GIMP](https://www.gimp.org/), [Krita](https://krita.org/) | Photos, painting | Photoshop |

**File formats to keep.** Native file first, then **STEP** for solids, **SVG** or **DXF** for flat work, **STL** or **3MF** for printing.

## Making

| Tool | Best at | Commercial equivalents |
| --- | --- | --- |
| [PrusaSlicer](https://www.prusa3d.com/prusaslicer/), [OrcaSlicer](https://github.com/OrcaSlicer/OrcaSlicer), [Cura](https://ultimaker.com/software/ultimaker-cura/) | Preparing prints | — |
| FreeCAD CAM workbench | Router and mill toolpaths | Fusion, VCarve, Mastercam |
| [Kiri:Moto](https://grid.space/kiri/) | Toolpaths and slicing in the browser | — |
| [mods](https://modsproject.org/) | Images to toolpaths, above all for circuit boards | — |
| [FlatCAM](http://flatcam.org/), [pcb2gcode](https://github.com/pcb2gcode/pcb2gcode) | Gerber files to milling paths | — |
| [Meshroom](https://alicevision.org/), [MeshLab](https://www.meshlab.net/) | Photos to mesh; cleaning a mesh | RealityCapture, Metashape |

## Embedded programming

| Tool | Choose it when |
| --- | --- |
| [MicroPython](https://micropython.org/) | You want a result this afternoon |
| [Arduino IDE](https://www.arduino.cc/en/software/) | You want many examples and libraries |
| [PlatformIO](https://platformio.org/) | A project has several files, boards or people |
| [Pico SDK](https://github.com/raspberrypi/pico-sdk), [ESP-IDF](https://github.com/espressif/esp-idf) | You need everything the chip can do |

Keep Python packages for each project separate:

```bash
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
python -m pip install pyserial
```

## Electronics and test

| Tool | Use it to |
| --- | --- |
| [KiCad](https://www.kicad.org/) | Draw schematics, lay out boards, check rules (commercial: Altium, Eagle) |
| [ngspice](https://ngspice.sourceforge.io/), [Falstad](https://www.falstad.com/circuit/) | See voltages and currents before you build |
| [Wokwi](https://wokwi.com/) | Try firmware with no hardware. It does not check currents |
| [sigrok and PulseView](https://sigrok.org/) | Record and decode signals with a low-cost logic analyzer |

**Which instrument?**

| Question | Instrument |
| --- | --- |
| Is the supply right? Is this connected? | Multimeter |
| Which bytes are on the wire? | Logic analyzer |
| Is the signal clean, slow or noisy? | Oscilloscope |

**Using a logic analyzer:** join the grounds first. Check that its inputs accept your voltage. Sample at least four times faster than the clock, and more if you can. Never connect it to a motor or to mains power.

## Networks and interfaces

| Tool | Use it for |
| --- | --- |
| [pyserial](https://pyserial.readthedocs.io/) | Reading a board from Python |
| Tkinter | A small window; it comes with most Python installs |
| [p5.js](https://p5js.org/), [Three.js](https://threejs.org/) | Drawing or 3D in a web page |
| Web Serial | A web page that talks to a USB board. Chromium browsers, on HTTPS or localhost |
| [Mosquitto](https://mosquitto.org/) (MQTT) | Many devices sharing messages |
| [Node-RED](https://nodered.org/) | Connecting things without much code |

## Documentation

| Tool | Use it for |
| --- | --- |
| Plain HTML and CSS | A site you fully understand |
| [Hugo](https://gohugo.io/), [Eleventy](https://www.11ty.dev/) | Writing in Markdown |
| [Forgejo](https://forgejo.org/) | Hosting Git yourself; public hosts work as well |
| [ImageMagick](https://imagemagick.org/) | Shrinking images |
| [FFmpeg](https://ffmpeg.org/) | Shrinking video |
| [Kdenlive](https://kdenlive.org/), [OBS Studio](https://obsproject.com/) | Editing and recording |

### Git, the useful minimum

```bash
git status                      # what has changed
git diff                        # exactly how
git add week-03/ index.html     # choose what to save
git commit -m "Read the button"
git push
git log --oneline               # what you did
git restore notes.md            # discard unsaved changes to one file
```

Read `git status` before every commit. Keep videos, build output and passwords out of the repository.
