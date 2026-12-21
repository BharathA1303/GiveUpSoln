/**
 * Scroll budget (in viewport heights) of the manifesto's unzip.
 * Beyond pins for HOLD + ZIP; Work is pulled up by ZIP so it is already
 * parked underneath when the zipper starts, and holds for the same distance.
 */
export const ZIP_HOLD_VH = 0.45
export const ZIP_PULL_VH = 1.15
export const ZIP_SPREAD_VH = 0.45
export const ZIP_VH = ZIP_PULL_VH + ZIP_SPREAD_VH
