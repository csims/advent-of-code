// https://adventofcode.com/2026/day/2

import { parseLines } from '../../utils/helpers'

const Colors = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5
} as const
type Color = keyof typeof Colors
const colorCount = Object.keys(Colors).length

/**
 * Part 1:
 * A robot follows directions along a list of repeating waypoints roygbv,
 * starting at r. Each direction in its program makes it travel to the next
 * occurring waypoint of that color. Find the total distance the robot travels
 * for the given program.
 */
export const part1 = (input: string) => {
  const lines = parseLines(input)
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const instructions = lines[0].split('') as readonly Color[]
  let traveled = 0
  let currentColor: Color = 'r'

  instructions.forEach(nextColor => {
    const currPos = Colors[currentColor]
    const nextPos = Colors[nextColor]
    // account for wrapping back around
    traveled += nextPos - currPos + (nextPos > currPos ? 0 : colorCount)
    currentColor = nextColor
  })

  return traveled
}

/**
 * Part 2:
 */
// export const part2 = (input: string) => {
//   const lines = parseLines(input)
// }
