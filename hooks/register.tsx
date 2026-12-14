import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Limit } from '../types'

const limits = atom({ plugin: 'limit-bar', key: 'limits' } as const, [] as Limit[])

const LABELS: Record<string, string> = { five_hour: '5h', seven_day: 'Woche' }
const SEGMENTS = 20

const colorFor = (p: number) => (p >= 90 ? 'red' : p >= 70 ? 'yellow' : 'green')

const resetText = (iso: string | undefined, now: number) => {
  if (!iso) return ''
  const ms = Date.parse(iso) - now
  if (!Number.isFinite(ms) || ms <= 0) return ''
  const min = Math.round(ms / 60000)
  const d = Math.floor(min / 1440)
  const h = Math.floor((min % 1440) / 60)
  const m = min % 60
  return d > 0 ? ` · Reset in ${d}d ${h}h` : h > 0 ? ` · Reset in ${h}h ${m}m` : ` · Reset in ${m}m`
}

export const register: Register = on => {
  const store = (rl: Limit[]) => (_: Limit[]) =>
    rl.filter(l => l.kind in LABELS).map(l => ({ kind: l.kind, percentUsed: l.percentUsed, resetsAt: l.resetsAt }))

  on('session.start', async ($, e, next) => {
    const result = await next(e)
    const { rateLimits } = await $.session.usage()
    if (rateLimits.length > 0) await update($, limits, store(rateLimits))
    return result
  })

  on('session.measure', async ($, e, next) => {
    if (e.changed.includes('rateLimits')) await update($, limits, store(e.rateLimits))
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    const list = await read($, limits)
    const { Box, Text } = $.ui.resolve(e)
    const now = await $.clock.now()

    if (list.length === 0) {
      return <Box><Text dimColor>Limits: noch keine Daten (erscheinen nach der ersten Antwort)</Text></Box>
    }

    const order = ['five_hour', 'seven_day']
    const sorted = [...list].sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind))

    return (
      <Box flexDirection="row" gap={3}>
        {sorted.map(l => {
          const p = Math.max(0, Math.min(100, l.percentUsed))
          const filled = Math.round((p / 100) * SEGMENTS)
          const color = colorFor(p)
          return (
            <Box key={l.kind} flexDirection="row" gap={1}>
              <Text bold>{LABELS[l.kind]}</Text>
              <Text color={color}>{'█'.repeat(filled)}</Text>
              <Text dimColor>{'░'.repeat(SEGMENTS - filled)}</Text>
              <Text color={color}>{`${Math.round(p)}%`}</Text>
              <Text dimColor>{resetText(l.resetsAt, now)}</Text>
            </Box>
          )
        })}
      </Box>
    )
  })
}
