export type DialogueLine<Speaker extends string = string> = readonly [Speaker, string]

export interface MissionStageInfo<Id extends string = string> {
  readonly id: Id
  readonly title: string
  readonly steps: number
  readonly point: readonly [number, number]
}

export interface ThreeStageMissionState {
  readonly completed: number
  readonly stageDone: readonly [boolean, boolean, boolean]
  readonly bookUnlocked: boolean
}

export function clampMissionCount(value: unknown, total: number): number {
  return Number.isInteger(value) && Number(value) >= 0 && Number(value) <= total ? Number(value) : 0
}

/**
 * Resolves which stage index is currently active for a sequential multi-stage mission.
 */
export function activeMissionStage(
  stages: readonly Pick<MissionStageInfo, 'steps'>[],
  completed: number,
): number {
  let cursor = 0
  for (let i = 0; i < stages.length; i++) {
    cursor += stages[i].steps
    if (completed < cursor) return i
  }
  return stages.length
}

/**
 * Returns [doneInStage, stageTotal] for the given stage index.
 */
export function stageStepRange(
  stages: readonly Pick<MissionStageInfo, 'steps'>[],
  stageIndex: number,
  completed: number,
): readonly [number, number] {
  let start = 0
  for (let i = 0; i < stageIndex && i < stages.length; i++) start += stages[i].steps
  const size = stages[stageIndex]?.steps ?? 0
  return [Math.max(0, Math.min(size, completed - start)), size]
}

export function stageCompleted(
  stages: readonly Pick<MissionStageInfo, 'steps'>[],
  stageIndex: number,
  completed: number,
): boolean {
  const [done, size] = stageStepRange(stages, stageIndex, completed)
  return size > 0 && done >= size
}

export function stageStepOffset(
  stages: readonly Pick<MissionStageInfo, 'steps'>[],
  stageIndex: number,
): number {
  let start = 0
  for (let i = 0; i < stageIndex && i < stages.length; i++) start += stages[i].steps
  return start
}

export type GenericTalkLine<S extends string = string> = DialogueLine<S>
