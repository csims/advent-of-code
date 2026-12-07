// https://adventofcode.com/2026/day/1

import { countOccurrences, product } from '../../utils/array'
import { parseLines } from '../../utils/helpers'

/**
 * Part 1:
 * Find the product of the 3 most common ids in the list
 */
export const part1 = (input: string) => {
  const lines = parseLines(input)
  const mostCommon = Object.entries(countOccurrences(lines))
    .toSorted(([_aKey, aVal], [_bKey, bVal]) => bVal - aVal)
    .slice(0, 3)
    .map(x => Number(x[0]))

  return product(mostCommon)
}

/**
 * Part 2:
 * Find the product of the 3 least common ids in the list
 */
export const part2 = (input: string) => {
  const lines = parseLines(input)

  const mostCommon = Object.entries(countOccurrences(lines))
    .toSorted(([_aKey, aVal], [_bKey, bVal]) => aVal - bVal)
    .slice(0, 3)
    .map(x => Number(x[0]))

  return product(mostCommon)
}
