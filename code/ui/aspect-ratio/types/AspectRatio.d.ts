import { type GetProps } from '@thestralui/core';
type RatioProp = {
    /** Width divided by height. Defaults to 1 for a square. */
    ratio?: number;
};
export declare const AspectRatio: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, import("@thestralui/core").ThestralUIElement, Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps, "ratio"> & RatioProp, import("@thestralui/core").StackStyleBase, Omit<{
    size?: number | import("@thestralui/core").Size | undefined;
}, "ratio">, import("@thestralui/core").StaticConfigPublic>;
export type AspectRatioProps = GetProps<typeof AspectRatio>;
export {};
//# sourceMappingURL=AspectRatio.d.ts.map