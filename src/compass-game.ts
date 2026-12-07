export const compassSteps = {
  N: [0, -1], E: [1, 0], S: [0, 1], O: [-1, 0],
} as const

export type Cardinal = keyof typeof compassSteps
type CompassBoard = {
  size: number
  walls: readonly number[]
  start: number
  stops: readonly number[]
  goal: number
  turns: number
  limit: number
}

export const boards: readonly CompassBoard[] = [
  {size:4,walls:[0,6,9,15],start:12,stops:[1],goal:3,turns:0,limit:10},
  {size:4,walls:[1,5,8,14],start:12,stops:[6],goal:3,turns:1,limit:10},
  {size:5,walls:[0,1,6,9,19,21],start:20,stops:[15,4],goal:24,turns:0,limit:18},
  {size:5,walls:[0,3,10,13,18,19,21],start:20,stops:[5,14],goal:22,turns:3,limit:20},
  {size:5,walls:[1,8,11,16,19,21,22],start:20,stops:[0,17,4],goal:24,turns:2,limit:24},
  {size:5,walls:[4,6,13,14,16,19,21,22],start:0,stops:[7,20,9],goal:24,turns:1,limit:26},
]

export const compassBoard = (round: number) => boards[round % boards.length]
export type CompassPoint = {pos: number; reached: number}
export const compassStart = (board: CompassBoard): CompassPoint => ({pos: board.start, reached: 0})

export function compassMove(board: CompassBoard, point: CompassPoint, direction: Cardinal): CompassPoint | undefined {
  const [dx, dy] = compassSteps[direction]
  const x = point.pos % board.size + dx
  const y = Math.floor(point.pos / board.size) + dy
  const pos = y * board.size + x
  if (x < 0 || x >= board.size || y < 0 || y >= board.size || board.walls.includes(pos)) return
  if (pos === board.goal && point.reached < board.stops.length) return
  return {pos, reached: point.reached + Number(pos === board.stops[point.reached])}
}

export function compassAnswer(round: number, route: string) {
  const board = compassBoard(round)
  if (!route.length || route.length > board.limit || /[^NESO]/.test(route)) return false
  let point = compassStart(board)
  for (const direction of route) {
    if (point.pos === board.goal) return false
    const next = compassMove(board, point, direction as Cardinal)
    if (!next) return false
    point = next
  }
  return point.pos === board.goal && point.reached === board.stops.length
}

export function compassScreenIndex(index: number, {size, turns}: CompassBoard) {
  let x = index % size
  let y = Math.floor(index / size)
  for (let t = 0; t < turns; t++) [x,y] = [size - 1 - y,x]
  return y * size + x
}
