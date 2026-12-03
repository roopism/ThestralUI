import type { StaticConfig } from '../types'

export function isThestralUIComponent<A>(comp: A): comp is A & {
  staticConfig: StaticConfig
} {
  const config = comp?.['staticConfig'] as StaticConfig | undefined
  return Boolean(config)
}
