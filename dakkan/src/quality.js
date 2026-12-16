// Select a fixed rendering budget for each device and mode. Camera input,
// frame time, door animation and time of day never select a different preset.
export function createQuality(software, touch) {
  const profiles = {
    light: {
      pixels: software ? 96000 : touch ? 205000 : 300000,
      maxRatio: 1,
      detail: 2,
      msaa: false,
      effects: 0,
    },
    auto: {
      pixels: software ? 360000 : touch ? 790000 : 1440000,
      maxRatio: 1.25,
      detail: 1,
      msaa: false,
      effects: 1,
    },
    high: {
      pixels: software ? 1690000 : touch ? 1620000 : 2660000,
      maxRatio: software ? 1.2 : 1.75,
      detail: 0,
      msaa: !software,
      effects: 2,
    },
  }
  return (mode) => profiles[mode] ?? profiles.auto
}
