// lib/crc32.ts
// Standard CRC-32 (IEEE 802.3 polynomial). Required by the ZIP format.

let table: Uint32Array | null = null;

function getTable(): Uint32Array {
  if (table) return table;
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    t[i] = c >>> 0;
  }
  table = t;
  return t;
}

export function crc32(buf: Buffer | Uint8Array): number {
  const t = getTable();
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = (t[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8)) >>> 0;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
