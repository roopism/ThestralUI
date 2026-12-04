type ThemeTokens = Readonly<Record<string, unknown>>;
export declare function createNativeNavigationTheme(tokens: ThemeTokens, scheme: 'light' | 'dark'): {
    dark: boolean;
    colors: {
        primary: string;
        background: string;
        card: string;
        text: string;
        border: string;
        notification: string;
        inactive: string;
    };
    fonts: {
        readonly regular: {
            readonly fontFamily: "System" | "sans-serif" | "system-ui, sans-serif";
            readonly fontWeight: '400';
        };
        readonly medium: {
            readonly fontFamily: "System" | "sans-serif" | "system-ui, sans-serif";
            readonly fontWeight: '500';
        };
        readonly bold: {
            readonly fontFamily: "System" | "sans-serif" | "system-ui, sans-serif";
            readonly fontWeight: '600';
        };
        readonly heavy: {
            readonly fontFamily: "System" | "sans-serif" | "system-ui, sans-serif";
            readonly fontWeight: '700';
        };
    };
};
type NavigationPalette<Color> = {
    colors: {
        primary: Color;
        background: Color;
        card: Color;
        text: Color;
        border: Color;
        inactive?: Color;
    };
};
export declare function getNativeStackScreenOptions<Color>({ colors }: NavigationPalette<Color>): {
    headerStyle: {
        backgroundColor: Color;
    };
    headerTintColor: Color;
    headerTitleStyle: {
        color: Color;
    };
    headerLargeStyle: {
        backgroundColor: Color;
    };
    headerLargeTitleStyle: {
        color: Color;
    };
    contentStyle: {
        backgroundColor: Color;
    };
};
export declare function getTabScreenOptions<Color>({ colors }: NavigationPalette<Color>): {
    headerStyle: {
        backgroundColor: Color;
    };
    headerTintColor: Color;
    headerTitleStyle: {
        color: Color;
    };
    tabBarStyle: {
        backgroundColor: Color;
        borderTopColor: Color;
        shadowColor: Color;
    };
    tabBarActiveTintColor: Color;
    tabBarInactiveTintColor: Color;
    sceneStyle: {
        backgroundColor: Color;
    };
};
export declare function useNativeNavigationTheme(): {
    theme: {
        dark: boolean;
        colors: {
            primary: string;
            background: string;
            card: string;
            text: string;
            border: string;
            notification: string;
            inactive: string;
        };
        fonts: {
            readonly regular: {
                readonly fontFamily: "System" | "sans-serif" | "system-ui, sans-serif";
                readonly fontWeight: '400';
            };
            readonly medium: {
                readonly fontFamily: "System" | "sans-serif" | "system-ui, sans-serif";
                readonly fontWeight: '500';
            };
            readonly bold: {
                readonly fontFamily: "System" | "sans-serif" | "system-ui, sans-serif";
                readonly fontWeight: '600';
            };
            readonly heavy: {
                readonly fontFamily: "System" | "sans-serif" | "system-ui, sans-serif";
                readonly fontWeight: '700';
            };
        };
    };
    nativeStackScreenOptions: {
        headerStyle: {
            backgroundColor: string;
        };
        headerTintColor: string;
        headerTitleStyle: {
            color: string;
        };
        headerLargeStyle: {
            backgroundColor: string;
        };
        headerLargeTitleStyle: {
            color: string;
        };
        contentStyle: {
            backgroundColor: string;
        };
    };
    tabScreenOptions: {
        headerStyle: {
            backgroundColor: string;
        };
        headerTintColor: string;
        headerTitleStyle: {
            color: string;
        };
        tabBarStyle: {
            backgroundColor: string;
            borderTopColor: string;
            shadowColor: string;
        };
        tabBarActiveTintColor: string;
        tabBarInactiveTintColor: string;
        sceneStyle: {
            backgroundColor: string;
        };
    };
};
export {};
//# sourceMappingURL=index.d.ts.map