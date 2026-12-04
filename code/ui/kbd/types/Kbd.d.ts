import { type GetProps } from '@thestralui/core';
declare const KbdFrame: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, import("@thestralui/core").ThestralUITextElement, import("@thestralui/core").RNThestralUITextNonStyleProps, import("@thestralui/core").TextStylePropsBase, {
    size?: "large" | "medium" | "small" | undefined;
}, import("@thestralui/core").StaticConfigPublic>;
type KeyPlatform = 'apple' | 'pc';
type KeyOptions = {
    /** A single key or a shortcut in press order. Mod is Command on Apple and Control on PC. */
    keys?: string | readonly string[];
    /** Override the detected keyboard platform, including during server rendering. */
    platform?: KeyPlatform;
};
export type KbdProps = GetProps<typeof KbdFrame> & KeyOptions;
export declare const Kbd: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, import("@thestralui/core").ThestralUITextElement, Omit<import("@thestralui/core").RNThestralUITextNonStyleProps, keyof KeyOptions> & KeyOptions, import("@thestralui/core").TextStylePropsBase, Omit<{
    size?: "large" | "medium" | "small" | undefined;
}, keyof KeyOptions>, import("@thestralui/core").StaticConfigPublic>;
export {};
//# sourceMappingURL=Kbd.d.ts.map