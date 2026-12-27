---
title: 3D scanning
shortTitle: 3D scanning
lead: Turn a real object into a mesh, then find out how wrong it is.
order: 7
handbook: "0.1"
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

### Methods

| Method | How it sees | Good for |
| --- | --- | --- |
| Photogrammetry | Matches points across many photos | Textured objects of any size |
| Structured light | A projected pattern bends over the shape | Small, detailed objects |
| Laser line | Watches a line move over the surface | Parts, accuracy |
| Depth camera | Time or pattern, at video speed | People, rooms |

### What fails

Shiny, transparent, black and hidden surfaces. Thin edges. Anything that moves. A plain white object gives photogrammetry nothing to match, so stick marks on it.

### Good photos for photogrammetry

Take 40 to 80, all in focus, overlapping by about two thirds, in even light, at two or three heights. Walk around the object. If you use a turntable instead, the background must be blank.

### Clean-up

Delete loose pieces, close small holes, reduce the triangles, then **scale to a caliper measurement**. A scan is not a CAD model. To get editable dimensions, trace over it in CAD.

## 4. Configuration

| Setting | Your value |
| --- | --- |
| Method and software | |
| Number of views | |
| Reference length, measured | |
| Same length in the mesh, after scaling | |
| Second length, as a check | |

## 5. Operating checklist

- [ ] Permission given
- [ ] Surface matte and textured; marks added if needed
- [ ] Light even; object and background still
- [ ] Every surface seen, **including the top**
- [ ] Mesh cleaned
- [ ] Scaled to one length, checked against a second
- [ ] Failures and method written down
