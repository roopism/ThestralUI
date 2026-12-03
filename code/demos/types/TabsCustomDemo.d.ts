import React from 'react';
export declare const TabsFrame: React.FunctionComponent<Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps & {
    __scopeTabs?: string;
} & {
    value?: string;
    defaultValue?: string | undefined;
    onValueChange?: ((value: string) => void) | undefined;
    size?: import("thestralui").TokenSize;
    orientation?: import("@thestralui/roving-focus").RovingFocusGroupProps['orientation'];
    dir?: import("@thestralui/roving-focus").RovingFocusGroupProps['dir'];
    activationMode?: 'automatic' | 'manual';
}, "size" | keyof import("@thestralui/web").StackStyleBase> & import("@thestralui/web").WithThemeValues<import("@thestralui/web").StackStyleBase> & {
    size?: import("thestralui").TokenSize | undefined;
} & import("@thestralui/web").WithShorthands<import("@thestralui/web").WithThemeValues<import("@thestralui/web").StackStyleBase>> & {
    ref?: React.Ref<import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods)> | undefined;
}> & import("@thestralui/web").StaticComponentObject<import("@thestralui/web").TamaDefer, import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods), import("@thestralui/core").RNThestralUIViewNonStyleProps & {
    __scopeTabs?: string;
} & {
    value?: string;
    defaultValue?: string | undefined;
    onValueChange?: ((value: string) => void) | undefined;
    size?: import("thestralui").TokenSize;
    orientation?: import("@thestralui/roving-focus").RovingFocusGroupProps['orientation'];
    dir?: import("@thestralui/roving-focus").RovingFocusGroupProps['dir'];
    activationMode?: 'automatic' | 'manual';
}, import("@thestralui/web").StackStyleBase, {
    size?: import("thestralui").TokenSize | undefined;
}, import("@thestralui/web").StaticConfigPublic> & Omit<import("@thestralui/web").StaticConfigPublic, "staticConfig"> & {
    __tama: [import("@thestralui/web").TamaDefer, import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods), import("@thestralui/core").RNThestralUIViewNonStyleProps & {
        __scopeTabs?: string;
    } & {
        value?: string;
        defaultValue?: string | undefined;
        onValueChange?: ((value: string) => void) | undefined;
        size?: import("thestralui").TokenSize;
        orientation?: import("@thestralui/roving-focus").RovingFocusGroupProps['orientation'];
        dir?: import("@thestralui/roving-focus").RovingFocusGroupProps['dir'];
        activationMode?: 'automatic' | 'manual';
    }, import("@thestralui/web").StackStyleBase, {
        size?: import("thestralui").TokenSize | undefined;
    }, import("@thestralui/web").StaticConfigPublic];
};
export declare const TabFrame: React.FunctionComponent<Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps & {
    __scopeTabs?: string;
} & {
    value: string;
    onInteraction?: (type: import("thestralui").InteractionType, layout: import("thestralui").TabLayout | null) => void;
    activeStyle?: import("thestralui").GetProps<typeof import("thestralui").TabsTabFrame>;
    activeTheme?: string | null;
}, "active" | "disabled" | "size" | keyof import("@thestralui/web").StackStyleBase> & import("@thestralui/web").WithThemeValues<import("@thestralui/web").StackStyleBase> & {
    active?: boolean | undefined;
    disabled?: boolean | undefined;
    size?: number | "0" | "0-25" | "0-5" | "0-75" | "1" | "1-5" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18" | "19" | "2" | "2-5" | "20" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "8" | "9" | "auto" | "inherit" | "max-content" | "min-content" | "unset" | true | `${number}dvh` | `${number}dvw` | `${number}lvh` | `${number}lvw` | `${number}rem` | `${number}svh` | `${number}svw` | `${number}vh` | `${number}vw` | `calc(${string})` | `max(${string})` | `min(${string})` | `var(${string})` | (`${string}%` & {}) | import("@thestralui/web").UnionableNumber | undefined;
} & import("@thestralui/web").WithShorthands<import("@thestralui/web").WithThemeValues<import("@thestralui/web").StackStyleBase>> & {
    ref?: React.Ref<import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods)> | undefined;
}> & import("@thestralui/web").StaticComponentObject<import("@thestralui/web").TamaDefer, import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods), import("@thestralui/core").RNThestralUIViewNonStyleProps & {
    __scopeTabs?: string;
} & {
    value: string;
    onInteraction?: (type: import("thestralui").InteractionType, layout: import("thestralui").TabLayout | null) => void;
    activeStyle?: import("thestralui").GetProps<typeof import("thestralui").TabsTabFrame>;
    activeTheme?: string | null;
}, import("@thestralui/web").StackStyleBase, {
    active?: boolean | undefined;
    disabled?: boolean | undefined;
    size?: number | "0" | "0-25" | "0-5" | "0-75" | "1" | "1-5" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18" | "19" | "2" | "2-5" | "20" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "8" | "9" | "auto" | "inherit" | "max-content" | "min-content" | "unset" | true | `${number}dvh` | `${number}dvw` | `${number}lvh` | `${number}lvw` | `${number}rem` | `${number}svh` | `${number}svw` | `${number}vh` | `${number}vw` | `calc(${string})` | `max(${string})` | `min(${string})` | `var(${string})` | (`${string}%` & {}) | import("@thestralui/web").UnionableNumber | undefined;
}, import("@thestralui/web").StaticConfigPublic> & Omit<import("@thestralui/web").StaticConfigPublic, "staticConfig"> & {
    __tama: [import("@thestralui/web").TamaDefer, import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods), import("@thestralui/core").RNThestralUIViewNonStyleProps & {
        __scopeTabs?: string;
    } & {
        value: string;
        onInteraction?: (type: import("thestralui").InteractionType, layout: import("thestralui").TabLayout | null) => void;
        activeStyle?: import("thestralui").GetProps<typeof import("thestralui").TabsTabFrame>;
        activeTheme?: string | null;
    }, import("@thestralui/web").StackStyleBase, {
        active?: boolean | undefined;
        disabled?: boolean | undefined;
        size?: number | "0" | "0-25" | "0-5" | "0-75" | "1" | "1-5" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18" | "19" | "2" | "2-5" | "20" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "8" | "9" | "auto" | "inherit" | "max-content" | "min-content" | "unset" | true | `${number}dvh` | `${number}dvw` | `${number}lvh` | `${number}lvw` | `${number}rem` | `${number}svh` | `${number}svw` | `${number}vh` | `${number}vw` | `calc(${string})` | `max(${string})` | `min(${string})` | `var(${string})` | (`${string}%` & {}) | import("@thestralui/web").UnionableNumber | undefined;
    }, import("@thestralui/web").StaticConfigPublic];
};
export declare const ContentFrame: React.FunctionComponent<Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps & {
    __scopeTabs?: string;
} & {
    value: string;
    forceMount?: boolean;
}, "size" | keyof import("@thestralui/web").StackStyleBase> & import("@thestralui/web").WithThemeValues<import("@thestralui/web").StackStyleBase> & {
    size?: import("thestralui").TokenSize | undefined;
} & import("@thestralui/web").WithShorthands<import("@thestralui/web").WithThemeValues<import("@thestralui/web").StackStyleBase>> & {
    ref?: React.Ref<import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods)> | undefined;
}> & import("@thestralui/web").StaticComponentObject<import("@thestralui/web").TamaDefer, import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods), import("@thestralui/core").RNThestralUIViewNonStyleProps & {
    __scopeTabs?: string;
} & {
    value: string;
    forceMount?: boolean;
}, import("@thestralui/web").StackStyleBase, {
    size?: import("thestralui").TokenSize | undefined;
}, import("@thestralui/web").StaticConfigPublic> & Omit<import("@thestralui/web").StaticConfigPublic, "staticConfig"> & {
    __tama: [import("@thestralui/web").TamaDefer, import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods), import("@thestralui/core").RNThestralUIViewNonStyleProps & {
        __scopeTabs?: string;
    } & {
        value: string;
        forceMount?: boolean;
    }, import("@thestralui/web").StackStyleBase, {
        size?: import("thestralui").TokenSize | undefined;
    }, import("@thestralui/web").StaticConfigPublic];
};
export declare const CustomTabs: React.FunctionComponent<Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps & {
    __scopeTabs?: string;
} & {
    value?: string;
    defaultValue?: string | undefined;
    onValueChange?: ((value: string) => void) | undefined;
    size?: import("thestralui").TokenSize;
    orientation?: import("@thestralui/roving-focus").RovingFocusGroupProps['orientation'];
    dir?: import("@thestralui/roving-focus").RovingFocusGroupProps['dir'];
    activationMode?: 'automatic' | 'manual';
}, "size" | keyof import("@thestralui/web").StackStyleBase> & import("@thestralui/web").WithThemeValues<import("@thestralui/web").StackStyleBase> & {
    size?: import("thestralui").TokenSize | undefined;
} & import("@thestralui/web").WithShorthands<import("@thestralui/web").WithThemeValues<import("@thestralui/web").StackStyleBase>> & {
    ref?: React.Ref<import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods)> | undefined;
}> & import("@thestralui/web").StaticComponentObject<import("@thestralui/web").TamaDefer, import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods), import("@thestralui/core").RNThestralUIViewNonStyleProps & {
    __scopeTabs?: string;
} & {
    value?: string;
    defaultValue?: string | undefined;
    onValueChange?: ((value: string) => void) | undefined;
    size?: import("thestralui").TokenSize;
    orientation?: import("@thestralui/roving-focus").RovingFocusGroupProps['orientation'];
    dir?: import("@thestralui/roving-focus").RovingFocusGroupProps['dir'];
    activationMode?: 'automatic' | 'manual';
}, import("@thestralui/web").StackStyleBase, {
    size?: import("thestralui").TokenSize | undefined;
}, import("@thestralui/web").StaticConfigPublic> & Omit<import("@thestralui/web").StaticConfigPublic, "staticConfig"> & {
    __tama: [import("@thestralui/web").TamaDefer, import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods), import("@thestralui/core").RNThestralUIViewNonStyleProps & {
        __scopeTabs?: string;
    } & {
        value?: string;
        defaultValue?: string | undefined;
        onValueChange?: ((value: string) => void) | undefined;
        size?: import("thestralui").TokenSize;
        orientation?: import("@thestralui/roving-focus").RovingFocusGroupProps['orientation'];
        dir?: import("@thestralui/roving-focus").RovingFocusGroupProps['dir'];
        activationMode?: 'automatic' | 'manual';
    }, import("@thestralui/web").StackStyleBase, {
        size?: import("thestralui").TokenSize | undefined;
    }, import("@thestralui/web").StaticConfigPublic];
} & {
    List: import("thestralui").ThestralUIComponent<Omit<import("@thestralui/web").GetFinalProps<import("@thestralui/core").RNThestralUIViewNonStyleProps, import("@thestralui/web").StackStyleBase, {
        size?: import("thestralui").TokenSize | undefined;
    }>, "__scopeTabs" | "disabled" | "loop"> & {
        __scopeTabs?: string;
    } & {
        loop?: boolean;
        disabled?: boolean;
    }, import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods), import("@thestralui/core").RNThestralUIViewNonStyleProps & {
        __scopeTabs?: string;
    } & {
        loop?: boolean;
        disabled?: boolean;
    }, import("@thestralui/web").StackStyleBase, {
        size?: import("thestralui").TokenSize | undefined;
    }, import("@thestralui/web").StaticConfigPublic>;
    Tab: React.FunctionComponent<Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps & {
        __scopeTabs?: string;
    } & {
        value: string;
        onInteraction?: (type: import("thestralui").InteractionType, layout: import("thestralui").TabLayout | null) => void;
        activeStyle?: import("thestralui").GetProps<typeof import("thestralui").TabsTabFrame>;
        activeTheme?: string | null;
    }, "active" | "disabled" | "size" | keyof import("@thestralui/web").StackStyleBase> & import("@thestralui/web").WithThemeValues<import("@thestralui/web").StackStyleBase> & {
        active?: boolean | undefined;
        disabled?: boolean | undefined;
        size?: number | "0" | "0-25" | "0-5" | "0-75" | "1" | "1-5" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18" | "19" | "2" | "2-5" | "20" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "8" | "9" | "auto" | "inherit" | "max-content" | "min-content" | "unset" | true | `${number}dvh` | `${number}dvw` | `${number}lvh` | `${number}lvw` | `${number}rem` | `${number}svh` | `${number}svw` | `${number}vh` | `${number}vw` | `calc(${string})` | `max(${string})` | `min(${string})` | `var(${string})` | (`${string}%` & {}) | import("@thestralui/web").UnionableNumber | undefined;
    } & import("@thestralui/web").WithShorthands<import("@thestralui/web").WithThemeValues<import("@thestralui/web").StackStyleBase>> & {
        ref?: React.Ref<import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods)> | undefined;
    }> & import("@thestralui/web").StaticComponentObject<import("@thestralui/web").TamaDefer, import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods), import("@thestralui/core").RNThestralUIViewNonStyleProps & {
        __scopeTabs?: string;
    } & {
        value: string;
        onInteraction?: (type: import("thestralui").InteractionType, layout: import("thestralui").TabLayout | null) => void;
        activeStyle?: import("thestralui").GetProps<typeof import("thestralui").TabsTabFrame>;
        activeTheme?: string | null;
    }, import("@thestralui/web").StackStyleBase, {
        active?: boolean | undefined;
        disabled?: boolean | undefined;
        size?: number | "0" | "0-25" | "0-5" | "0-75" | "1" | "1-5" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18" | "19" | "2" | "2-5" | "20" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "8" | "9" | "auto" | "inherit" | "max-content" | "min-content" | "unset" | true | `${number}dvh` | `${number}dvw` | `${number}lvh` | `${number}lvw` | `${number}rem` | `${number}svh` | `${number}svw` | `${number}vh` | `${number}vw` | `calc(${string})` | `max(${string})` | `min(${string})` | `var(${string})` | (`${string}%` & {}) | import("@thestralui/web").UnionableNumber | undefined;
    }, import("@thestralui/web").StaticConfigPublic> & Omit<import("@thestralui/web").StaticConfigPublic, "staticConfig"> & {
        __tama: [import("@thestralui/web").TamaDefer, import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods), import("@thestralui/core").RNThestralUIViewNonStyleProps & {
            __scopeTabs?: string;
        } & {
            value: string;
            onInteraction?: (type: import("thestralui").InteractionType, layout: import("thestralui").TabLayout | null) => void;
            activeStyle?: import("thestralui").GetProps<typeof import("thestralui").TabsTabFrame>;
            activeTheme?: string | null;
        }, import("@thestralui/web").StackStyleBase, {
            active?: boolean | undefined;
            disabled?: boolean | undefined;
            size?: number | "0" | "0-25" | "0-5" | "0-75" | "1" | "1-5" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18" | "19" | "2" | "2-5" | "20" | "3" | "3-5" | "4" | "4-5" | "5" | "6" | "7" | "8" | "9" | "auto" | "inherit" | "max-content" | "min-content" | "unset" | true | `${number}dvh` | `${number}dvw` | `${number}lvh` | `${number}lvw` | `${number}rem` | `${number}svh` | `${number}svw` | `${number}vh` | `${number}vw` | `calc(${string})` | `max(${string})` | `min(${string})` | `var(${string})` | (`${string}%` & {}) | import("@thestralui/web").UnionableNumber | undefined;
        }, import("@thestralui/web").StaticConfigPublic];
    };
    Content: React.FunctionComponent<Omit<import("@thestralui/core").RNThestralUIViewNonStyleProps & {
        __scopeTabs?: string;
    } & {
        value: string;
        forceMount?: boolean;
    }, "size" | keyof import("@thestralui/web").StackStyleBase> & import("@thestralui/web").WithThemeValues<import("@thestralui/web").StackStyleBase> & {
        size?: import("thestralui").TokenSize | undefined;
    } & import("@thestralui/web").WithShorthands<import("@thestralui/web").WithThemeValues<import("@thestralui/web").StackStyleBase>> & {
        ref?: React.Ref<import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods)> | undefined;
    }> & import("@thestralui/web").StaticComponentObject<import("@thestralui/web").TamaDefer, import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods), import("@thestralui/core").RNThestralUIViewNonStyleProps & {
        __scopeTabs?: string;
    } & {
        value: string;
        forceMount?: boolean;
    }, import("@thestralui/web").StackStyleBase, {
        size?: import("thestralui").TokenSize | undefined;
    }, import("@thestralui/web").StaticConfigPublic> & Omit<import("@thestralui/web").StaticConfigPublic, "staticConfig"> & {
        __tama: [import("@thestralui/web").TamaDefer, import("react-native").View | (HTMLElement & import("@thestralui/web").ThestralUIElementMethods), import("@thestralui/core").RNThestralUIViewNonStyleProps & {
            __scopeTabs?: string;
        } & {
            value: string;
            forceMount?: boolean;
        }, import("@thestralui/web").StackStyleBase, {
            size?: import("thestralui").TokenSize | undefined;
        }, import("@thestralui/web").StaticConfigPublic];
    };
};
export declare function TabsCustomDemo(): import("react/jsx-runtime").JSX.Element;
