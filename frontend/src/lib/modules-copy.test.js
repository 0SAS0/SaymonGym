import { describe, expect, it } from 'vitest'
import { MODULES, GROUPS, PRESETS } from './modules.js'
import { moduleCopy, groupCopy, presetCopy } from './modules-copy.js'

describe('modules-copy', () => {
  it('matches the English module metadata with the displayed product name', () => {
    const m = moduleCopy(), g = groupCopy(), p = presetCopy()
    for (const x of MODULES) {
      const desc = x.id === 'motivation' ? 'Streaks, challenges, badges, recaps and your year in SaymonGym.' : x.desc
      expect(m[x.id]).toEqual([x.title, desc])
    }
    for (const x of GROUPS) expect(g[x.id]).toBe(x.title)
    for (const x of PRESETS) expect(p[x.id]).toEqual([x.title, x.desc])
    expect(Object.keys(m)).toHaveLength(MODULES.length)
  })
})
