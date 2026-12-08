/** Smaller than this holds no speech (at 32 kbps, 1 KB is about a quarter of a second). */
export const MIN_AUDIO_BYTES = 1024;

export function usableAudio<T extends { buffer: Buffer }>(clips: T[]): T[] {
  return clips.filter((c) => c.buffer.length >= MIN_AUDIO_BYTES);
}
