import {link, protocol} from 'yolocard-sdk';

// TS T0 [historical: 80 31 e0 73], no interface bytes, T=0 only (no TCK).
const ATR = '3B 04 80 31 E0 73';

const comm = protocol.createCommunicator(await link.requestUsbTransport());
comm.onATRSet(atr => console.log('New ATR', atr))
comm.onResetCold(_ => console.log('Cold reset'))
comm.onResetWarm(_ => console.log('Warm reset'))
comm.onATRTransmitted(_ => console.log('ATR Transmitted'))
comm.onSpeedNegotiated((fi, di) => console.log('Negotiated speed:', fi, di))
comm.onVoltageSkip(voltage => console.log('Skipped voltage class:', voltage))
comm.onClockStart(_ => console.log('Clocking started'))
comm.onClockStop(_ => console.log('Clock is down'))
comm.onHardwareFail(_ => console.log('Yolocard reported it has an internal failure.'))

comm.onFrame(frame => {
    console.log(`${frame.side}\t${frame.clock}\t-> ${frame.byteHex}`)
});

await comm.connect(); // may raise Firmware Unsupported
await comm.setAtr(ATR);
// Ready to insert!

// comm.clearCallbacks()
// comm.disconnect()
