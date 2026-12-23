// The season the world is built for: spring (the default: the cherries in full bloom, fresh
// leaves, the ivy just leafing out) or autumn (the owner's photo, late November).
export type WorldSeason='spring'|'autumn'
export let SEASON:WorldSeason='spring'
export function setWorldSeason(s:WorldSeason){SEASON=s}
