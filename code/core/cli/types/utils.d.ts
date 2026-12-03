import type { ThestralUIOptions, ThestralUIProjectInfo } from '@thestralui/static';
import type { CLIResolvedOptions, CLIUserOptions } from '@thestralui/types';
export declare function getOptions({ root, tsconfigPath, thestraluiOptions, host, debug, loadThestralUIOptions, }?: Partial<CLIUserOptions>): Promise<CLIResolvedOptions>;
export declare function ensure(condition: boolean, message: string): void;
export declare const loadThestralUI: (opts: Partial<ThestralUIOptions>) => Promise<ThestralUIProjectInfo | null>;
export declare function registerDispose(cb: () => void): void;
export declare function disposeAll(): void;
//# sourceMappingURL=utils.d.ts.map