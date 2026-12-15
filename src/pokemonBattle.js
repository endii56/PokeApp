const STAT_WEIGHTS = {
  HP: 1.1,
  Ataque: 1.15,
  Defensa: 0.9,
  'At. especial': 1.1,
  'Def. especial': 0.85,
  Velocidad: 1.05,
}

export function getStatValue(pokemon, statName) {
  return pokemon.stats.find((stat) => stat.name === statName)?.value ?? 0
}

export function calculateBattlePower(pokemon) {
  return pokemon.stats.reduce(
    (total, stat) => total + stat.value * (STAT_WEIGHTS[stat.name] ?? 1),
    0,
  )
}

export function comparePokemon(leftPokemon, rightPokemon) {
  return leftPokemon.stats.map((leftStat) => {
    const rightValue = getStatValue(rightPokemon, leftStat.name)

    return {
      difference: leftStat.value - rightValue,
      left: leftStat.value,
      name: leftStat.name,
      right: rightValue,
    }
  })
}

export function simulateBattle(leftPokemon, rightPokemon) {
  const leftPower = calculateBattlePower(leftPokemon)
  const rightPower = calculateBattlePower(rightPokemon)

  if (leftPower === rightPower) {
    return {
      margin: 0,
      summary: 'Combate empatado por potencia total.',
      winner: null,
    }
  }

  const winner = leftPower > rightPower ? leftPokemon : rightPokemon

  return {
    margin: Math.round(Math.abs(leftPower - rightPower)),
    summary: `${winner.displayName} gana por potencia estimada.`,
    winner: winner.name,
  }
}
