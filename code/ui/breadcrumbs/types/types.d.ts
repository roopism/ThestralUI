import type { ViewProps } from '@thestralui/core';
import type { SizableTextProps } from '@thestralui/text';
export interface BreadcrumbItem {
    label: string;
    href?: string;
    onPress?: () => void;
    accessibilityLabel?: string;
}
export interface BreadcrumbsProps extends Omit<ViewProps, 'children' | 'size' | 'dir'> {
    /** Ancestors in reading order, ending with the current page. */
    items: readonly BreadcrumbItem[];
    /** Visible slots including the overflow trigger. Defaults to five, minimum three. */
    maxItems?: number;
    size?: SizableTextProps['size'];
    dir?: 'ltr' | 'rtl';
    overflowLabel?: string;
}
export interface OverflowProps {
    items: readonly BreadcrumbItem[];
    label: string;
    size: BreadcrumbsProps['size'];
    dir: 'ltr' | 'rtl';
}
//# sourceMappingURL=types.d.ts.map