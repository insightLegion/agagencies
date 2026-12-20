// The scene ships without sound. The import map points the harness's paper-sound import here, so the
// harness (kept unchanged) gets a silent stand-in and the 29 kB sound engine is not loaded.
export class PaperSound { unlock() {} flap() {} }
