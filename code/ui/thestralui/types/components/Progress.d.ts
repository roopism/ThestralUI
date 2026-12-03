import { type GetProps } from '@thestralui/core';
import { type ProgressExtraProps } from '@thestralui/progress';
export declare const ProgressIndicator: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, import("@thestralui/core").ThestralUIElement, Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps, "__scopeProgress"> & {
    __scopeProgress?: import("@thestralui/create-context").Scope;
}, import("@thestralui/core").StackStyleBase, Omit<{}, "__scopeProgress">, import("@thestralui/core").StaticConfigPublic>;
declare const ProgressFrame: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, import("@thestralui/core").ThestralUIElement, Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps, "__scopeProgress" | keyof ProgressExtraProps> & ProgressExtraProps & {
    __scopeProgress?: import("@thestralui/create-context").Scope;
}, import("@thestralui/core").StackStyleBase, Omit<{
    size?: import("@thestralui/progress").ProgressSize | undefined;
}, "__scopeProgress" | keyof ProgressExtraProps>, import("@thestralui/core").StaticConfigPublic>;
export declare const Progress: import("@thestralui/core").Combined<import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, import("@thestralui/core").ThestralUIElement, Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps, "__scopeProgress" | keyof ProgressExtraProps> & ProgressExtraProps & {
    __scopeProgress?: import("@thestralui/create-context").Scope;
}, import("@thestralui/core").StackStyleBase, Omit<{
    size?: import("@thestralui/progress").ProgressSize | undefined;
}, "__scopeProgress" | keyof ProgressExtraProps>, import("@thestralui/core").StaticConfigPublic>, {
    Indicator: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, import("@thestralui/core").ThestralUIElement, Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps, "__scopeProgress"> & {
        __scopeProgress?: import("@thestralui/create-context").Scope;
    }, import("@thestralui/core").StackStyleBase, Omit<{}, "__scopeProgress">, import("@thestralui/core").StaticConfigPublic>;
}>;
export type ProgressProps = GetProps<typeof ProgressFrame> & ProgressExtraProps;
export {};
//# sourceMappingURL=Progress.d.ts.map