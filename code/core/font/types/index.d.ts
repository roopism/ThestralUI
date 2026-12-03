import type { CreateThestralUIProps } from '@thestralui/web';
type FontDefinition = NonNullable<CreateThestralUIProps['fonts']>[string];
export declare function addFont(props: {
    fontFamilyName: string;
    fontFamily: FontDefinition;
    insertCSS?: boolean;
    update?: boolean;
}): {
    fontFamily: import("@thestralui/web").GenericFont<string | number | symbol>;
    fontFamilyToken?: undefined;
    fontDeclaration?: undefined;
} | {
    fontFamily?: undefined;
    fontFamilyToken: import("@thestralui/web").GenericFont<string | number | symbol>;
    fontDeclaration: {
        [x: string]: {
            name: string;
            declarations: string[];
            language: string;
        };
    };
} | undefined;
export {};
//# sourceMappingURL=index.d.ts.map