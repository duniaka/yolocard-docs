# State machine

`card.createT0Machine` tracks T=0 command boundaries for you — mounted
straight onto a [`Communicator`](./protocol), it turns raw bytes into parsed
`ApduCommand`s and sends back whatever you return.

<<< ../../example/card-t0.js

<script setup>
import src from '../../example/card-t0.js?raw'
</script>

<Demo :src="src" />

No Le/GET RESPONSE dance — `onCommand` answers with whatever bytes go back
(data + SW1SW2), sent as-is.
