import { View, type GetProps } from '@thestralui/core';
import { type ReactElement } from 'react';
export type AlertSize = 'sm' | 'md' | 'lg';
export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';
export type AlertProps = Omit<GetProps<typeof View>, 'children' | 'role' | 'size' | 'title'> & {
    variant?: AlertVariant;
    size?: AlertSize;
    title?: string;
    description?: string;
    /** Decorative artwork. Include meaningful information in the message. */
    icon?: ReactElement;
    /** A separately accessible control, such as a button or link. */
    action?: ReactElement;
    role?: 'alert' | 'status';
    /** Show the dismiss button and receive its activation. */
    onDismiss?: () => void;
    dismissLabel?: string;
};
export declare function Alert({ variant, size, role, title, description, icon, action, onDismiss, dismissLabel, theme, accessibilityLabel, 'aria-label': label, ...frameProps }: AlertProps): import("react").JSX.Element | null;
//# sourceMappingURL=Alert.d.ts.map