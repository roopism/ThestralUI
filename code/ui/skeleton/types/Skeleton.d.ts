import { View, type GetProps, type SizeTokens } from '@thestralui/core';
declare const sizeTokens: {
    readonly xs: '2';
    readonly sm: '3';
    readonly md: '4';
    readonly lg: '6';
    readonly xl: '8';
};
type ViewProps = GetProps<typeof View>;
type SkeletonOptions = {
    children?: never;
    /** The outline of the content being loaded. */
    shape?: 'text' | 'circle' | 'rect';
    /** Number of placeholder rows for the text shape. */
    lines?: number;
    /** Row or rectangle height, or the diameter of a circle. */
    size?: keyof typeof sizeTokens | SizeTokens | number;
    /** Reading direction for the text rows and shimmer. */
    dir?: 'ltr' | 'rtl';
};
export type SkeletonProps = ViewProps & SkeletonOptions;
export declare const Skeleton: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, import("@thestralui/core").ThestralUIElement, Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps, "accessibilityLabel" | "accessibilityState" | "aria-label" | keyof SkeletonOptions> & SkeletonOptions & Pick<import("@thestralui/core").GetFinalProps<import("@thestralui/core").RNThestralUIViewNonStyleProps, import("@thestralui/core").StackStyleBase, {}>, "accessibilityLabel" | "accessibilityState" | "aria-label">, import("@thestralui/core").StackStyleBase, Omit<{}, "accessibilityLabel" | "accessibilityState" | "aria-label" | keyof SkeletonOptions>, import("@thestralui/core").StaticConfigPublic>;
export {};
//# sourceMappingURL=Skeleton.d.ts.map