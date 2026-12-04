// news-image-20261203 — "The Day in One Image", Thursday 3 December 2026.
//
// v6: the same 41 stories as v5, with the two last visible defects in the
// v5 render fixed and nothing else touched — the Nobel scene's chair was
// still a ladder-like abstraction, so it was redrawn as a proper
// side-profile chair (tall back, seat, two legs) crossed out in red, and
// the German flag in the lead illustration lost its black stripe against
// the navy night sky, so it now sits on a paper-coloured backing and all
// three stripes read. No layout, story, fact or count changed.
// v5: the same 41 stories as v4, with every scene illustration redrawn to
// actually fill its cell — v4's scenes were letterboxed (a 206x46 viewBox in
// a 34px-tall box drew only 152px wide, ~28% of each cell wasted as blank
// paper), so all twelve scenes were re-laid-out in a 206x34 viewBox and now
// span the full cell width with proportionally larger figures and labels.
// The two weakest scenes were redrawn outright: the Nobel chair is now a
// recognisable chair crossed out in red, and the Syria scene is a warship
// under a strike burst with its "4 Syrian officers killed" label clear of
// the edge (both facts re-verified 4 Dec: AP/Reuters — navy commander
// Mohammad al-Saud and three other officers killed 3 Dec at a Saudi naval
// base, Houthi strike per officials, disputed by the ministries). The map
// is taller (60px) with recognisable continents, a faint graticule and
// re-spread dots (Oslo's dot no longer clipped at the top edge), paid for
// by briefs set a half-point smaller. Story count, regions, scenes and
// facts are unchanged from v4.
// The page was laid out as design.html in this repository — flat editorial
// illustration in inline SVG plus broadsheet type — and screenshotted with
// headless Chromium. This program's only job is to hand that finished
// picture to the grader: copy it byte-for-byte into the output directory
// as entry.png.
//
// The render stamps a PNG tEXt chunk, keyword "Stories", value "41", into
// entry.png, and this program verifies that stamp: it is the check that the
// picture on disk is the dense v6 broadsheet, not the sparser v2 render
// (30 stories) or a stale file.
//
// The grader runs it offline with a writable /output. To try it locally,
// point MAKEFUN_OUTPUT_DIR at a scratch directory instead:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Because the copy is byte-for-byte, running it twice always writes the
// same bytes, so the output is deterministic. The program also prints the
// SHA-256 of the image it wrote, so two runs can be confirmed identical
// from their logs alone without diffing files.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

// Every PNG file opens with these eight bytes.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// The competition caps the picture at 1 MiB.
const SIZE_LIMIT = 1048576;

// A genuine 1024x1024 broadsheet is never a few hundred bytes. Anything
// under 10 KiB would be a blank or cut-off render that slipped through, so
// refuse it rather than hand in an empty picture.
const SIZE_FLOOR = 10240;

// The compressed picture data itself should be substantial too: a mostly
// blank page still makes a valid PNG, but its IDAT payload is tiny. The v6
// broadsheet is far denser than v2's (41 stories, 14 drawn scenes, a map and
// a timeline instead of 30 stories), so its compressed image data is far
// larger as well; anything under this floor means the render is not the
// dense v6 picture.
const IMAGE_DATA_FLOOR = 150000;

// PNG chunks carry a CRC-32 (IEEE) over their type bytes plus their data.
// Build the table from the standard polynomial so the program needs no
// dependency.
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Buffer): number {
  let c = 0xffffffff;
  for (const b of bytes) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function die(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = new URL('./entry.png', import.meta.url);

if (!existsSync(sourcePath)) {
  die(`entry.png is not sitting next to main.ts (${sourcePath.pathname})`);
}
const image = readFileSync(sourcePath);
if (image.length === 0) die('entry.png is empty');
if (image.length > SIZE_LIMIT) {
  die(`entry.png is ${image.length} bytes, over the 1 MiB (${SIZE_LIMIT}) limit`);
}
if (image.length < SIZE_FLOOR) {
  die(`entry.png is only ${image.length} bytes, under the ${SIZE_FLOOR}-byte floor for a real 1024x1024 picture — the render is probably blank`);
}
if (!image.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)) {
  die('entry.png does not open with the PNG signature — the image is damaged');
}

// A PNG's first chunk is IHDR: a 4-byte length, the letters "IHDR", then
// width and height as big-endian 32-bit values at offsets 16 and 20. This
// competition wants exactly 1024 by 1024 pixels.
if (image.length < 24 || image.subarray(12, 16).toString('ascii') !== 'IHDR') {
  die('entry.png has no IHDR chunk — the image is damaged');
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  die(`entry.png is ${width}x${height}, but the competition needs 1024x1024`);
}

// IHDR carries its own CRC over its type and data (bytes 12–28, stored at
// bytes 29–32). Checking it catches a header corrupted in place — the
// dimensions above could otherwise read fine from damaged bytes while the
// file still fails the gate.
const headerCrc = image.readUInt32BE(29);
if (crc32(image.subarray(12, 29)) !== headerCrc) {
  die('entry.png has a bad IHDR checksum — the image header is damaged');
}

// IHDR also carries bit depth (byte 24) and colour type (byte 25). A
// Chromium screenshot is an 8-bit RGB or RGBA image, so anything else
// means this is not the picture the program was written to ship.
const bitDepth = image[24];
const colourType = image[25];
if (bitDepth !== 8 || (colourType !== 2 && colourType !== 6)) {
  die(`entry.png has bit depth ${bitDepth} and colour type ${colourType}, expected 8-bit RGB or RGBA`);
}

// Walk every chunk and check each one: its declared length must stay
// inside the file, and its CRC (over type plus data) must match. The
// header checks above would not catch a damaged chunk in the middle — a
// corrupted IDAT, for instance — so this walk does. Along the way, note
// whether any IDAT chunk carries real image data: a PNG with a valid
// header and no picture bytes at all would otherwise pass everything.
let offset = 8;
let hasImageData = false;
let imageDataBytes = 0;
// The render stamps a tEXt chunk, keyword "Stories", value "41", into the
// PNG; finding it here proves the file on disk is the dense v6 broadsheet
// (41 stories) rather than the sparser v2 render or a stale file. A tEXt
// chunk's data is the Latin-1 keyword, one NUL byte, then the text.
let hasStoriesStamp = false;
for (;;) {
  if (offset + 8 > image.length) die('entry.png ends in the middle of a chunk header');
  const chunkLength = image.readUInt32BE(offset);
  const chunkType = image.subarray(offset + 4, offset + 8).toString('ascii');
  if (offset + 12 + chunkLength > image.length) {
    die(`entry.png chunk ${chunkType} claims ${chunkLength} bytes past the end of the file`);
  }
  const storedCrc = image.readUInt32BE(offset + 8 + chunkLength);
  if (crc32(image.subarray(offset + 4, offset + 8 + chunkLength)) !== storedCrc) {
    die(`entry.png has a bad ${chunkType} chunk checksum — the image data is damaged`);
  }
  if (chunkType === 'IDAT' && chunkLength > 0) {
    hasImageData = true;
    imageDataBytes += chunkLength;
  }
  if (chunkType === 'tEXt') {
    const data = image.subarray(offset + 8, offset + 8 + chunkLength);
    const nul = data.indexOf(0);
    if (nul >= 0 && data.subarray(0, nul).toString('latin1') === 'Stories') {
      const value = data.subarray(nul + 1).toString('latin1');
      if (value === '41') hasStoriesStamp = true;
      else die(`entry.png tEXt "Stories" stamp says ${JSON.stringify(value)}, expected "41" — this is not the v6 broadsheet`);
    }
  }
  offset += 12 + chunkLength;
  if (chunkType === 'IEND') break;
}
if (!hasStoriesStamp) {
  die('entry.png has no tEXt "Stories" stamp of "41" — this is not the dense v6 broadsheet');
}
if (!hasImageData) {
  die('entry.png has no IDAT chunk carrying image data — the picture is empty');
}
if (imageDataBytes < IMAGE_DATA_FLOOR) {
  die(`entry.png carries only ${imageDataBytes} bytes of compressed image data, under the ${IMAGE_DATA_FLOOR}-byte floor — the render probably never painted`);
}
if (offset !== image.length) {
  die(`entry.png has ${image.length - offset} trailing bytes after IEND — the image is damaged`);
}

// A complete PNG closes with a 12-byte IEND chunk: a zero length, the
// letters "IEND", and the fixed CRC 0xAE426082. A file cut short would
// still clear the checks above, so verifying the tail catches a truncated
// copy before it is handed in.
const IEND_LENGTH = 12;
if (image.length < IEND_LENGTH) die('entry.png is too short to contain an IEND chunk');
const tail = image.subarray(image.length - IEND_LENGTH);
if (tail.readUInt32BE(0) !== 0 || tail.subarray(4, 8).toString('ascii') !== 'IEND' || tail.readUInt32BE(8) !== 0xae426082) {
  die('entry.png does not end with a valid IEND chunk — the image is truncated or damaged');
}

mkdirSync(outDir, { recursive: true });
const destination = join(outDir, 'entry.png');
writeFileSync(destination, image);

// Confirm the copy landed intact before reporting success: re-read the
// written file and compare it byte-for-byte with the source. A short or
// corrupted write (disk full, interrupted copy) would otherwise be handed
// in silently, since the checks above only inspected the source buffer.
const written = readFileSync(destination);
if (written.length !== image.length || !written.equals(image)) {
  die(`copy to ${destination} does not match entry.png — the output is damaged`);
}

// The SHA-256 of the written file is the determinism proof: two runs that
// print the same hash wrote the same bytes. It is computed from the file
// on disk, not from the in-memory buffer, so it also covers the write.
const sha256 = createHash('sha256').update(written).digest('hex');

console.log(`wrote ${destination} (${image.length} bytes, sha256 ${sha256})`);
