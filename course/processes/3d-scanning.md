---
title: 3D scanning
shortTitle: 3D scanning
lead: Turn a real object into a mesh, then find out how wrong it is.
order: 7
handbook: "0.2"
---

**In:** an object. **Out:** a clean mesh, scaled to a real measurement.

## 1. Rules and safety

- Ask before you scan a person, and agree on what happens to the file. A face or body scan is personal data.
- Ask before you publish a scan of someone else’s design.

## 2. Critical hazards

> [!WARNING]
> Do not stare into a scanner’s laser or projector. Flashing light can trigger seizures in some people, so ask first.

> [!WARNING]
> Scanning spray and powder make dust. Use them outdoors or with extraction.

## 3. Principles and technique

### How it finds depth

A single picture cannot show how far away a point is. Seen from two places, it can (Figure 1). Every method here uses that idea, except for depth cameras that time the light.

![Two views fix a point in space; one view leaves it anywhere along a line](figures/3d-scanning/triangulate.svg)

*Figure 1. This is why every surface has to be seen at least twice.*

### Methods

| Method | How it sees | Good for |
| --- | --- | --- |
| Photogrammetry | Matches points across many photos | Textured objects of any size |
| Structured light | A projected pattern bends over the shape | Small, detailed objects |
| Laser line | Watches a line move over the surface | Parts, accuracy |
| Depth camera | Time or pattern, at video speed | People, rooms |

### What fails

Shiny, transparent, black and hidden surfaces (Figure 2). Thin edges. Anything that moves. A plain white object gives photogrammetry nothing to match, so stick marks on it.

![Shiny, clear, black and hidden surfaces](figures/3d-scanning/surfaces.svg)

*Figure 2. Dull the first three with removable spray or chalk, if the owner agrees. Turn the object to reach the last.*

### Good photos for photogrammetry

Take 40 to 80, all in focus, overlapping by about two thirds, in even light, at two or three heights (Figure 3). Walk around the object. If you use a turntable instead, the background must be blank.

![A ring of camera positions seen from above, and three heights seen from the side](figures/3d-scanning/path.svg)

*Figure 3. Move the camera, not only the angle. Include the high ring, or the top will be missing.*

### Clean-up

Delete loose pieces, close small holes, reduce the triangles, then **scale to a caliper measurement**. A scan is not a CAD model. To get editable dimensions, trace over it in CAD.

A mesh has no size of its own until you give it one (Figure 4).

![Measure two lengths, scale to one, check the other](figures/3d-scanning/scale.svg)

*Figure 4. The second length tells you how good the scan is.*

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| Object appears twice, slightly shifted | It moved, or two passes did not line up | Keep still; more overlap |
| Holes | Never seen, or shiny | More angles; marks or spray |
| Lumpy flat surfaces | Too few points, or poor light | Closer; more views; even light |
| Software uses only some photos | Too little overlap or texture | Smaller steps; add marks around the object |
| Slicer is very slow | Too many triangles | Reduce them before export |

## 4. Configuration

### The scan

| Setting | Your value |
| --- | --- |
| Method and software | |
| Number of views | |
| Reference length, measured | |
| Same length in the mesh, after scaling | |
| Second length, as a check | |

### Test: how good is it?

Scan something you can measure, such as a painted wooden block. Scale it to its longest side. Compare the other two sides, and check whether the corners are square. Do this once for each method you use.

### Record for each method

| Method | Object size | Views | Error on the second length | Time taken | Date |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |

## 5. Operating checklist

- [ ] Permission given
- [ ] Surface matte and textured; marks added if needed
- [ ] Light even; object and background still
- [ ] Every surface seen, **including the top**
- [ ] Mesh cleaned
- [ ] Scaled to one length, checked against a second
- [ ] Failures and method written down
