import { Vector2 } from 'three'
import { walkable } from './land'

const forestGrid = {step:.4, width:51, depth:39, originX:-10, originZ:-7.6}
type Grid = typeof forestGrid & {precision?:number}
type Walkable = (x:number,z:number)=>boolean

const directions = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]

function clear(a: Vector2, b: Vector2, canWalk: Walkable,precision=.035) {
  const count = Math.ceil(a.distanceTo(b) / precision)
  for (let i = 1; i <= count; i++) {
    const t = i / count
    if (!canWalk(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)) return false
  }
  return true
}

export function findPath(start: Vector2, target: Vector2, repaired: boolean) {
  return findGridPath(start,target,(x,z)=>walkable(x,z,repaired),forestGrid)
}

export function findGridPath(start:Vector2,target:Vector2,canWalk:Walkable,grid:Grid){
  const {step,width,depth,originX,originZ}=grid
  const canSee=(a:Vector2,b:Vector2)=>clear(a,b,canWalk,grid.precision)
  if (canSee(start, target)) return [target.clone()]
  const points = Array.from({ length: width * depth }, (_, i) =>
    new Vector2(originX + (i % width) * step, originZ + Math.floor(i / width) * step))
  const valid = points.map(p => canWalk(p.x, p.y))
  function nearest(to: Vector2, from?: Vector2) {
    let best = -1
    let distance = Infinity
    for (let i = 0; i < points.length; i++) {
      if (!valid[i]) continue
      const d = points[i].distanceToSquared(to)
      if (d < distance && (!from || canSee(from, points[i]))) {
        best = i
        distance = d
      }
    }
    return best
  }
  const first = nearest(start, start)
  const end = nearest(target)
  if (first < 0 || end < 0) return []
  const cost = new Float32Array(points.length).fill(Infinity)
  const previous = new Int32Array(points.length).fill(-1)
  const closed = new Uint8Array(points.length)
  const queue = new Set([first])
  cost[first] = 0
  let bestReached = first
  while (queue.size) {
    let current = first
    let bestScore = Infinity
    for (const i of queue) {
      const score = cost[i] + points[i].distanceTo(points[end])
      if (score < bestScore) {
        current = i
        bestScore = score
      }
    }
    queue.delete(current)
    if (points[current].distanceToSquared(target) < points[bestReached].distanceToSquared(target)) bestReached = current
    if (current === end) break
    closed[current] = 1
    const x = current % width
    const z = Math.floor(current / width)
    for (const [dx, dz] of directions) {
      const nx = x + dx
      const nz = z + dz
      if (nx < 0 || nz < 0 || nx >= width || nz >= depth) continue
      const next = nz * width + nx
      if (closed[next] || !valid[next] || !canSee(points[current], points[next])) continue
      const nextCost = cost[current] + step * Math.hypot(dx, dz)
      if (nextCost < cost[next]) {
        cost[next] = nextCost
        previous[next] = current
        queue.add(next)
      }
    }
  }
  const route = []
  for (let i = bestReached; i >= 0; i = previous[i]) route.unshift(points[i])
  if (canSee(route[route.length - 1], target)) route.push(target.clone())
  const smooth: Vector2[] = []
  let anchor = start
  for (let i = 0; i < route.length;) {
    let furthest = i
    while (furthest + 1 < route.length && canSee(anchor, route[furthest + 1])) furthest++
    anchor = route[furthest]
    smooth.push(anchor)
    i = furthest + 1
  }
  return smooth
}
