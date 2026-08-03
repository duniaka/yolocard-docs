# Protocol layer

Connect over WebUSB, receive decoded device frames, and clock raw bytes onto
the I/O line. Your page plays the card.

Two namespaces meet here: `link` owns the physical connection (bytes in, bytes
out, no idea what a frame is), and `protocol` owns a link and speaks frames over
it.

<<< ../../example/protocol-usage.js

<script setup>
import src from '../../example/protocol-usage.js?raw'
</script>

<Demo :src="src" />

Command boundaries aren't tracked here — collect bytes yourself and hand them
to `card.parseApdu`, or let [the state machine](./state-machine) do it for you
on T=0.

PPS is handled by the device — `ModeUpdate` just reports the result, and the
PPS bytes pass through as ordinary `RxByte`/`TxByte`. Firmware is checked
automatically; unsupported keeps streaming but raises `error`.

`requestUsbTransport()` needs a user gesture. `reconnectUsbTransport()`
re-attaches without one. In Node, swap in `new link.NodeUsbTransport(device)`.
