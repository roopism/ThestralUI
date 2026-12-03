import type { GetProps, ThestralUITextElement } from '@thestralui/core';
import type { SelectScopedProps } from './types.js';
export declare const ITEM_TEXT_NAME = "SelectItemText";
export declare const SelectItemTextFrame: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, ThestralUITextElement, import("@thestralui/core").RNThestralUITextNonStyleProps, import("@thestralui/core").TextStylePropsBase, {}, import("@thestralui/core").StaticConfigPublic>;
type SelectItemTextExtraProps = SelectScopedProps<{}>;
export type SelectItemTextProps = GetProps<typeof SelectItemTextFrame> & SelectItemTextExtraProps;
export declare const SelectItemText: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, ThestralUITextElement, Omit<import("@thestralui/core").RNThestralUITextNonStyleProps, "scope"> & {
    scope?: import("./types.js").SelectScopes;
}, import("@thestralui/core").TextStylePropsBase, Omit<{}, "scope">, import("@thestralui/core").StaticConfigPublic>;
export {};
//# sourceMappingURL=SelectItemText.d.ts.map