const WEATHER_SPEED_ABILITIES = {
  rain: ['swift swim', 'nado rapido'],
  sandstorm: ['sand rush', 'impetu arena'],
  snow: ['slush rush', 'quitanieves'],
  sun: ['chlorophyll', 'clorofila'],
}

export function getSpeedStat(detail) {
  return detail.stats.find((stat) => stat.name === 'Velocidad' || stat.name === 'Speed')?.value ?? 0
}

export function calculateEffectiveSpeed(participant, tailwind, weather = 'none') {
  const stagedSpeed = applySpeedStage(calculateBattleSpeed(participant), participant.speedStage)
  const tailwindMultiplier = tailwind[participant.team] ? 2 : 1
  const weatherMultiplier = getWeatherSpeedMultiplier(participant.selectedAbility, weather)
  const itemMultiplier = participant.choiceScarf ? 1.5 : 1
  return Math.floor(stagedSpeed * tailwindMultiplier * weatherMultiplier * itemMultiplier)
}

export function calculateBattleSpeed(participant) {
  const speedEvs = toClassicSpeedEvs(participant.speedEvs ?? 0)
  const rawSpeed = Math.floor((((2 * participant.speed + 31 + Math.floor(speedEvs / 4)) * 50) / 100) + 5)
  if (participant.speedNature) return Math.floor(rawSpeed * 1.1)
  if (participant.speedNatureNegative) return Math.floor(rawSpeed * 0.9)
  return rawSpeed
}

export function clampSpeedEvs(value) {
  const numericValue = Number(value)
  const safeValue = Number.isFinite(numericValue) ? numericValue : 0
  return Math.round(Math.min(32, Math.max(0, safeValue)))
}

export function toClassicSpeedEvs(speedPoints) {
  return clampSpeedEvs(speedPoints) * 8
}

export function applySpeedStage(speed, stage = 0) {
  if (stage > 0) return Math.floor(speed * ((2 + stage) / 2))
  if (stage < 0) return Math.floor(speed * (2 / (2 + Math.abs(stage))))
  return speed
}

export function formatSpeedStage(stage = 0) {
  return stage > 0 ? `+${stage}` : stage.toString()
}

export function isSpeedTie(orderedParticipants, index) {
  return index > 0 && orderedParticipants[index].effectiveSpeed === orderedParticipants[index - 1].effectiveSpeed
}

export function getWeatherSpeedMultiplier(ability = '', weather = 'none') {
  return WEATHER_SPEED_ABILITIES[weather]?.includes(normalizeAbilityName(ability)) ? 2 : 1
}

export function hasWeatherSpeedAbility(abilities = []) {
  const speedAbilities = new Set(Object.values(WEATHER_SPEED_ABILITIES).flat())
  return abilities.some((ability) => speedAbilities.has(normalizeAbilityName(ability)))
}

export function normalizeAbilityName(ability) {
  return ability
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[-_]+/g, ' ')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
}
