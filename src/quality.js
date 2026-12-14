// Adapt the budget only during consecutive frames of interaction. Loading,
// the first frame of a gesture and the higher-resolution still are not samples.
export function createQuality(software, touch) {
  const low = software ? 96000 : touch ? 205000 : 300000
  const high = software ? 192000 : touch ? 790000 : 1440000
  const initial = software ? 136000 : touch ? 450000 : 900000
  let budget = initial,
    count = 0,
    elapsed = 0
  let last, previous
  return (moving, mode, now) => {
    if (mode !== previous) {
      budget = initial
      previous = mode
      last = undefined
    }
    if (!moving || last === undefined) {
      count = elapsed = 0
    } else if (mode === 'auto') {
      elapsed += Math.min(200, now - last)
      count++
      if (count >= 8 && (elapsed / count > 39 || count >= 36)) {
        if (elapsed / count > 39) budget = Math.max(low, Math.round(budget * 0.67))
        else if (elapsed / count < 21) budget = Math.min(high, Math.round(budget * 1.25))
        count = elapsed = 0
      }
    }
    last = moving ? now : undefined
    const light = mode === 'light'
    const beauty = mode === 'high'
    const constrained = light || software || (!beauty && budget <= initial * 0.7)
    const stillPixels = light
      ? software
        ? 360000
        : touch
          ? 560000
          : 790000
      : beauty
        ? software
          ? 1690000
          : touch
            ? 1620000
            : 2660000
        : software || touch
          ? 1040000
          : 1960000
    return {
      pixels: moving ? (light ? low : beauty ? high : budget) : stillPixels,
      // Keep an intermediate level on faster GPUs to avoid thinning out the garden.
      detail: moving ? (constrained ? 2 : 1) : light ? 1 : 0,
      msaa: beauty && !software && !moving,
      cheap: constrained && moving,
      fullEffects: !moving && !light,
      maxRatio: moving ? (touch ? 1.35 : 1) : beauty && !software ? 1.75 : 1.2,
    }
  }
}
