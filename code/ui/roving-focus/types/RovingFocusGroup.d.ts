import { View, type ThestralUIChangeEventDetails } from '@thestralui/core';
import * as React from 'react';
type PrimitiveDivProps = React.ComponentPropsWithoutRef<typeof View>;
export type RovingFocusChangeDetails = ThestralUIChangeEventDetails<'keyboard' | 'trigger-focus' | 'focus-out', React.KeyboardEvent | React.MouseEvent | React.FocusEvent>;
export type RovingFocusEntryDetails = ThestralUIChangeEventDetails<'trigger-focus', React.FocusEvent>;
interface RovingFocusGroupImplProps extends Omit<PrimitiveDivProps, 'dir'>, RovingFocusGroupOptions {
    currentTabStopId?: string | null;
    defaultCurrentTabStopId?: string;
    onCurrentTabStopIdChange?: (tabStopId: string | null, details: RovingFocusChangeDetails) => void;
    onEntryFocus?: (details: RovingFocusEntryDetails) => void;
}
type PrimitiveSpanProps = React.ComponentPropsWithoutRef<typeof View>;
interface RovingFocusItemProps extends PrimitiveSpanProps {
    tabStopId?: string;
    active?: boolean;
}
declare const RovingFocusGroupItem: import("@thestralui/compose-refs").RefComponent<import("@thestralui/core").ThestralUIElement, ScopedProps<RovingFocusItemProps>>;
type ScopedProps<P> = P & {
    __scopeRovingFocusGroup?: string;
};
type Orientation = React.AriaAttributes['aria-orientation'];
type Direction = 'ltr' | 'rtl';
interface RovingFocusGroupOptions {
    /**
     * The orientation of the group.
     * Mainly so arrow navigation is done accordingly (left & right vs. up & down)
     */
    orientation?: Orientation;
    /**
     * The direction of navigation between items.
     */
    dir?: Direction;
    /**
     * Whether keyboard navigation should loop around
     * @defaultValue false
     */
    loop?: boolean;
}
interface RovingFocusGroupProps extends RovingFocusGroupImplProps {
}
declare const RovingFocusGroup: import("@thestralui/helpers").Combined<import("@thestralui/compose-refs").RefComponent<import("@thestralui/core").ThestralUIElement, ScopedProps<RovingFocusGroupProps>>, {
    Item: import("@thestralui/compose-refs").RefComponent<import("@thestralui/core").ThestralUIElement, ScopedProps<RovingFocusItemProps>>;
}>;
export { RovingFocusGroup, RovingFocusGroupItem };
export type { RovingFocusGroupProps, RovingFocusItemProps };
//# sourceMappingURL=RovingFocusGroup.d.ts.map