// https://adventofcode.com/2026/day/2

import { countOccurrences } from '../../utils/array'
import { parseLines } from '../../utils/helpers'

const colors = ['r', 'o', 'y', 'g', 'b', 'v']
const colorPos = colors.reduce<Record<string, number>>(
  (acc, curr, idx) => ({ ...acc, [curr]: idx }),
  {}
)

const distanceToNext = (current: string, next: string) => {
  const currPos = colorPos[current]
  const nextPos = colorPos[next]
  // account for wrapping back around
  return nextPos - currPos + (nextPos > currPos ? 0 : colors.length)
}

/**
 * Part 1:
 * A robot follows directions along a list of repeating waypoints roygbv,
 * starting at r. Each direction in its program makes it travel to the next
 * occurring waypoint of that color. Find the total distance the robot travels
 * for the given program.
 */
export const part1 = (input: string) => {
  const lines = parseLines(input)
  const instructions = lines[0].split('')
  let traveled = 0
  let currentColor: string = colors[0]

  instructions.forEach(nextColor => {
    traveled += distanceToNext(currentColor, nextColor)
    currentColor = nextColor
  })

  return traveled
}

/**
 * Part 2:
 * If the instructions were arranged such that the robot traveled the farthest
 * possible distance between each waypoint, find the max distance the robot
 * could travel for the given instructions.
 */
export const part2 = (input: string) => {
  const lines = parseLines(input)
  const instructions = lines[0].split('')
  const instructionCounts = new Map(
    Object.entries(countOccurrences(instructions))
  )
  let currentColor = colors[0]
  let distance = 0

  while (instructionCounts.size > 0) {
    const maxDistance = instructionCounts.keys().reduce(
      (currentMax, nextInstr) => {
        const nextDistance = distanceToNext(currentColor, nextInstr)
        return nextDistance > currentMax.distance
          ? { color: nextInstr, distance: nextDistance }
          : currentMax
      },
      {
        color: '',
        distance: 0
      }
    )

    currentColor = maxDistance.color
    distance += maxDistance.distance

    const remainingCount = instructionCounts.get(currentColor) ?? 0
    if (remainingCount > 1) {
      instructionCounts.set(currentColor, remainingCount - 1)
    } else {
      instructionCounts.delete(currentColor)
    }
  }

  return distance
}
