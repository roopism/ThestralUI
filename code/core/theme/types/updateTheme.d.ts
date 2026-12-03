import type { ThemeDefinition, ThemeName } from '@thestralui/web';
export declare function updateTheme({ name, theme, }: {
    name: ThemeName | (string & {});
    theme: Partial<Record<keyof ThemeDefinition, any>>;
}): {
    themeRaw: import("@thestralui/web").ThemeParsed;
    theme: import("@thestralui/web").ThemeParsed;
    cssRules: string[];
} | undefined;
//# sourceMappingURL=updateTheme.d.ts.map