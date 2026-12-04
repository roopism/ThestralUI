import { createBreadcrumbs } from './Breadcrumbs'
import { destinationProps } from './destination'
import { Overflow } from './Overflow'

export type { BreadcrumbItem, BreadcrumbsProps } from './types'
export const Breadcrumbs = createBreadcrumbs(Overflow, destinationProps)
