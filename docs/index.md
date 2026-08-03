---
layout: home
hero:
  name: YoloCard
  text: A 5€ smart card emulator
  tagline: Flash a STM32 Blackpill, plug it into your Android or PC, and play the card in JavaScript — straight from the browser, thanks to WebUSB.
  actions:
    - theme: brand
      text: Protocol example
      link: /examples/protocol
features:
  - title: You control every byte
    details: Set the ATR, answer each APDU yourself — real ISO 7816-4 line traffic, not a canned simulation.
  - title: Same code, any device
    details: One JS API over WebUSB — desktop Chrome/Edge/Opera or Android, no native app to ship.
  - title: Built for research
    details: Live callbacks for every frame, reset, and speed negotiation on the line — inspect, replay, or fuzz an ISO 7816 reader without proprietary tooling.
---

<img src="./diagram.png" alt="Android/PC via Chrome WebUSB to the YoloCard board to any ISO 7816 reader" style="display: block; margin: 0 auto;">

## Install

```sh
npm install yolocard-sdk
```

Requires a Chromium-based browser (Chrome, Edge, Opera) served over HTTPS or
`localhost`. `link.requestUsbTransport()` must be called from a user gesture.
Connecting to the reader may need an adapter, depending on the reader's contacts.

## Relay bytes

`link` moves bytes, `protocol` frames them — that's the whole seam, joined
below. Call it from a user gesture (WebUSB opens the picker on a click). There's
no `card` state machine tracking command boundaries for you: collect the
reader's bytes yourself and reach for `card.parseApdu(bytes)` once you have a
complete command.

<<< ../example/device-comm-link.js
