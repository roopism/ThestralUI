import type { RefComponent } from '@thestralui/compose-refs';
import type { ReservedThemePropName, VariableValIn } from '@thestralui/core';
import type { ReactNode } from 'react';
import type { ThemeKeys } from './index.js';
type ThemeUpdateValues = string extends ThemeKeys ? {} : {
    [Key in Exclude<ThemeKeys, ReservedThemePropName>]?: VariableValIn;
};
export type ThemeUpdateProps = ThemeUpdateValues & {
    children?: ReactNode;
};
export declare const ThemeUpdate: RefComponent<unknown, ThemeUpdateProps>;
export {};
//# sourceMappingURL=theme-update.d.ts.map