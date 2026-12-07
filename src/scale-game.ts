export const scalePuzzles = [
  {target:11, count:3, stock:[1,2,3,5,7], hidden:false},
  {target:14, count:3, stock:[1,2,4,5,6,8], hidden:false},
  {target:19, count:4, stock:[1,2,4,5,6,8], hidden:false},
  {target:22, count:4, stock:[2,3,5,6,7,9], hidden:false},
  {target:18, count:3, stock:[2,3,4,6,7,9], hidden:true},
  {target:25, count:4, stock:[2,3,5,6,8,9], hidden:true},
] as const

export const scalePuzzle = (round: number) => scalePuzzles[round % scalePuzzles.length]

export function scaleAnswer(round: number, value: string) {
  const {target, count, stock} = scalePuzzle(round)
  const weights = value.split(',').map(Number)
  return weights.length === count && new Set(weights).size === count &&
    weights.every(n => (stock as readonly number[]).includes(n)) &&
    weights.reduce((total, weight) => total + weight, 0) === target
}
