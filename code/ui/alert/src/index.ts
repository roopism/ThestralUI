import { createAlert } from './Alert'
import { useAnnouncement } from './useAnnouncement'

export type { AlertProps, AlertSize, AlertVariant } from './Alert'
export const Alert = createAlert(useAnnouncement)
