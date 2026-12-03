import { Popover as UiPopover } from '@thestralui/popover';
import * as React from 'react';
export declare const PopoverContent: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, import("@thestralui/core").ThestralUIElement, Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps, keyof import("@thestralui/popover").PopoverContentTypeProps> & import("@thestralui/popover").PopoverContentTypeProps, import("@thestralui/core").StackStyleBase, Omit<{}, keyof import("@thestralui/popover").PopoverContentTypeProps>, import("@thestralui/core").StaticConfigPublic>;
export declare const PopoverArrow: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, import("@thestralui/core").ThestralUIElement, Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps, keyof import("@thestralui/popper").PopperArrowExtraProps> & import("@thestralui/popper").PopperArrowExtraProps, import("@thestralui/core").StackStyleBase, Omit<{}, keyof import("@thestralui/popper").PopperArrowExtraProps>, import("@thestralui/core").StaticConfigPublic>;
export type Popover = UiPopover;
export declare const Popover: import("@thestralui/core").Combined<import("@thestralui/core").RefComponent<UiPopover, Omit<import("@thestralui/popper").PopperProps, "scope"> & {
    scope?: import("@thestralui/popover").PopoverScopes;
} & {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean, via?: "hover" | "press") => void;
    keepChildrenMounted?: boolean | 'lazy';
    hoverable?: boolean | import("@thestralui/floating").UseHoverProps;
    disableFocus?: boolean;
    disableDismissable?: boolean;
    zIndex?: number;
} & import("@thestralui/core").RefProp<UiPopover>>, {
    Anchor: import("@thestralui/core").RefComponent<import("@thestralui/core").ThestralUIElement, import("@thestralui/popover").PopoverAnchorProps>;
    Arrow: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, import("@thestralui/core").ThestralUIElement, Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps, keyof import("@thestralui/popper").PopperArrowExtraProps> & import("@thestralui/popper").PopperArrowExtraProps, import("@thestralui/core").StackStyleBase, Omit<{}, keyof import("@thestralui/popper").PopperArrowExtraProps>, import("@thestralui/core").StaticConfigPublic>;
    Trigger: import("@thestralui/core").RefComponent<import("@thestralui/core").ThestralUIElement, import("@thestralui/popover").PopoverTriggerProps>;
    Content: import("@thestralui/core").ThestralUIComponent<import("@thestralui/core").TamaDefer, import("@thestralui/core").ThestralUIElement, Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps, keyof import("@thestralui/popover").PopoverContentTypeProps> & import("@thestralui/popover").PopoverContentTypeProps, import("@thestralui/core").StackStyleBase, Omit<{}, keyof import("@thestralui/popover").PopoverContentTypeProps>, import("@thestralui/core").StaticConfigPublic>;
    Close: import("@thestralui/core").RefComponent<import("@thestralui/core").ThestralUIElement, import("@thestralui/popover").PopoverCloseProps>;
    Adapt: import("@thestralui/core").Combined<(props: import("@thestralui/adapt").AdaptProps) => React.JSX.Element, {
        Contents: typeof import("@thestralui/adapt").AdaptContents;
    }>;
    ScrollView: import("@thestralui/core").RefComponent<import("@thestralui/scroll-view").ScrollViewRef, import("@thestralui/popover").PopoverScrollViewProps>;
    FocusScope: (props: import("@thestralui/focus-scope/types/types").ScopedProps<import("@thestralui/focus-scope").FocusScopeControllerProps>) => React.JSX.Element;
}>;
//# sourceMappingURL=Popover.d.ts.map