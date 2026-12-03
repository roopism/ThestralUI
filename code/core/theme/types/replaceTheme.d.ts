import type { ThemeDefinition } from '@thestralui/web';
export declare function replaceTheme({ name, theme, }: {
    name: string;
    theme: Partial<Record<keyof ThemeDefinition, any>>;
}): {
    themeRaw: import("@thestralui/web").ThemeParsed;
    theme: import("@thestralui/web").ThemeParsed;
    cssRules: string[];
} | undefined;
//# sourceMappingURL=replaceTheme.d.ts.map