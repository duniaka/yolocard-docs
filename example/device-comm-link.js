let debounce;
const waitAllFramesFinished = (cb, ms) => {
    clearTimeout(debounce);
    setTimeout(cb, ms)
}


import {link, protocol} from 'yolocard-sdk';

// TS T0 [historical: 80 31 e0 73], no interface bytes, T=0 only (no TCK).
const ATR = '3B 04 80 31 E0 73'; // or [0x3b, 0x04, 0x80, 0x31, 0xe0, 0x73]

const comm = protocol.createCommunicator(await link.requestUsbTransport());
comm.onATRSet(atr => console.log('New ATR', atr))
comm.onResetCold(_ => console.log('Cold reset'))
comm.onResetWarm(_ => console.log('Cold reset'))
comm.onATRTransmitted(_ => console.log('ATR Transmitted'))
comm.onSpeedNegotiated(speed => console.log('Negotiated speed:', speed))
comm.onVoltageSkip(voltage => console.log('Skipped voltage class:', voltage))
comm.onClockStart(speed => console.log(`Clocking started: ${speed} Hz`))
comm.onClockStop(_ => console.log('Clock is down'))
comm.onHardwareFail(_ => console.log('Yolocard reported it has an internal failure.'))

comm.onFrame(frame => {
    console.log(`${frame.side}\t${frame.clock}\t-> ${frame.byteHex}`)
})
comm.onFrame(frame => {
    waitAllFramesFinished(() => frame.comm.sendBytes([0x6d, 0x00]))
});

await comm.connect(); // may raise Firmware Unsupported
await comm.setAtr(ATR);
// Ready to insert!

// comm.clearCallbacks()
// comm.disconnect()
