import type { GetProps, ThestralUIElement } from '@thestralui/core';
import type { Scope } from '@thestralui/create-context';
import type { ImageProps } from '@thestralui/image';
declare const createAvatarScope: import("@thestralui/create-context").CreateScope;
type ImageLoadingStatus = 'idle' | 'loading' | 'loaded' | 'error';
type AvatarImageProps = Partial<ImageProps> & {
    onLoadingStatusChange?: (status: ImageLoadingStatus) => void;
};
declare const AvatarImage: import("@thestralui/core").RefComponent<ThestralUIElement, AvatarImageProps>;
export declare const AvatarFallbackFrame: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, ThestralUIElement, import("@thestralui/core").RNThestralUIViewNonStyleProps, import("@thestralui/core").StackStyleBase, {}, import("@thestralui/core").StaticConfigPublic>;
type AvatarFallbackExtraProps = {
    /** The delay in milliseconds before the fallback renders. */
    delay?: number;
};
type AvatarFallbackProps = GetProps<typeof AvatarFallbackFrame> & AvatarFallbackExtraProps;
declare const AvatarFallback: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, ThestralUIElement, Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps, "__scopeAvatar" | "delay"> & AvatarFallbackExtraProps & {
    __scopeAvatar?: Scope;
}, import("@thestralui/core").StackStyleBase, Omit<{}, "__scopeAvatar" | "delay">, import("@thestralui/core").StaticConfigPublic>;
export declare const AvatarFrame: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, ThestralUIElement, import("@thestralui/core").RNThestralUIViewNonStyleProps, import("@thestralui/core").StackStyleBase, {
    circular?: boolean | undefined;
    size?: number | import("@thestralui/core").Size | undefined;
    transparent?: boolean | undefined;
}, import("@thestralui/core").StaticConfigPublic & {
    memo: true;
}>;
type AvatarProps = GetProps<typeof AvatarFrame>;
/**
 * @summary A component that displays an image or a fallback icon.
 * @see — Docs https://github.com/roopism/thestralUI
 *
 * @example
 * ```tsx
 * <Avatar circular size="10">
 *  <Avatar.Image
 *    aria-label="Cam"
 *    src="https://images.unsplash.com/photo-1548142813-c348350df52b?&w=150&h=150&dpr=2&q=80"
 *  />
 *  <Avatar.Fallback backgroundColor="blue-10" />
 * </Avatar>
 * ```
 */
declare const Avatar: import("@thestralui/helpers").Combined<import("@thestralui/core").RefComponent<ThestralUIElement, import("@thestralui/core").GetFinalProps<import("@thestralui/core").RNThestralUIViewNonStyleProps, import("@thestralui/core").StackStyleBase, {
    circular?: boolean | undefined;
    size?: number | import("@thestralui/core").Size | undefined;
    transparent?: boolean | undefined;
}>>, {
    Image: import("@thestralui/core").RefComponent<ThestralUIElement, AvatarImageProps>;
    Fallback: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, ThestralUIElement, Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps, "__scopeAvatar" | "delay"> & AvatarFallbackExtraProps & {
        __scopeAvatar?: Scope;
    }, import("@thestralui/core").StackStyleBase, Omit<{}, "__scopeAvatar" | "delay">, import("@thestralui/core").StaticConfigPublic>;
}>;
export { createAvatarScope, Avatar, AvatarImage, AvatarFallback };
export type { AvatarProps, AvatarImageProps, AvatarFallbackProps };
//# sourceMappingURL=Avatar.d.ts.map