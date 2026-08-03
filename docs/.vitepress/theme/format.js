// Readable formatting for the runnable demos, kept here so the example snippets
// on each page stay minimal. Turns device frames, APDU commands, and bigints
// into one-line strings.
import { protocol } from 'yolocard-sdk';

const { DeviceFrameType } = protocol;

const hx = (n) => '0x' + (n & 0xff).toString(16).padStart(2, '0');
const hexBytes = (u8) => [...u8].map((b) => b.toString(16).padStart(2, '0')).join(' ');

function frameLine(f) {
  const name = DeviceFrameType[f.type] ?? hx(f.type); // numeric enum -> name
  switch (f.type) {
    case DeviceFrameType.Hello:
      return `#${f.id}  ${name}  proto=${f.protoVer} fw=${f.fw}`;
    case DeviceFrameType.RxByte:
      return `#${f.id}  ${name}  ${hx(f.byte)}${f.valid ? '' : '  !parity'}`;
    case DeviceFrameType.TxByte:
      return `#${f.id}  ${name}  ${hx(f.byte)}`;
    case DeviceFrameType.ModeUpdate:
      return `#${f.id}  ${name}  f=${f.f}`;
    case DeviceFrameType.AtrSet:
      return `#${f.id}  ${name}  storedLen=${f.storedLen}`;
    default:
      return `#${f.id}  ${name}`;
  }
}

const isFrame = (v) => v && typeof v === 'object' && typeof v.type === 'number' && typeof v.coreTime === 'bigint';
const isApdu = (v) => v && typeof v === 'object' && v.data instanceof Uint8Array && 'cla' in v;

export function fmt(v) {
  if (typeof v === 'bigint') return v.toString();
  if (isFrame(v)) return frameLine(v);
  if (isApdu(v)) return `APDU  ${hx(v.cla)} ${hx(v.ins)} ${hx(v.p1)} ${hx(v.p2)}  data=[${hexBytes(v.data)}]`;
  if (v && typeof v === 'object') return JSON.stringify(v, (_, x) => (typeof x === 'bigint' ? x.toString() : x));
  return String(v);
}
