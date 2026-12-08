/** Run: npx tsx src/lib/audio.spec.ts */
import assert from "node:assert/strict";

import { MIN_AUDIO_BYTES, usableAudio } from "./audio.js";

const clip = (bytes: number) => ({ buffer: Buffer.alloc(bytes) });
const [first, empty, last] = [clip(890_585), clip(5), clip(MIN_AUDIO_BYTES)];

assert.deepEqual(usableAudio([first, empty, last]), [first, last]);
assert.deepEqual(usableAudio([empty, clip(0)]), []);
console.log("audio.spec: ok");
