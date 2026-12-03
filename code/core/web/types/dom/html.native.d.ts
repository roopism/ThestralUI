import type { StrictDOMAnchorProps, StrictDOMButtonProps, StrictDOMImageProps, StrictDOMInputProps, StrictDOMLabelProps, StrictDOMListItemProps, StrictDOMProps, StrictDOMTextAreaProps, StrictDOMVoidProps } from '@thestralui/dom';
import type { StackNonStyleProps, StackStyleBase, ThestralUIElement, ThestralUITextElement, TextNonStyleProps, TextProps, TextStylePropsBase } from '../types.js';
import type { ViewProps } from '../views/View.js';
/** regular ThestralUI non-style props win when the strict DOM contract names the same prop */
type MergeHTMLProps<DOMProps, ThestralUIProps, ThestralUINonStyleProps> = Omit<DOMProps, keyof ThestralUINonStyleProps> & ThestralUIProps;
export declare const html: {
    a: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMAnchorProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMAnchorProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    article: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    aside: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    b: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    bdi: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    bdo: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    blockquote: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    br: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMVoidProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMVoidProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    button: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMButtonProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMButtonProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    code: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    del: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    div: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    em: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    fieldset: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    footer: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    form: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    h1: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    h2: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    h3: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    h4: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    h5: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    h6: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    header: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    hr: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMVoidProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMVoidProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    i: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    img: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMImageProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMImageProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    input: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMInputProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMInputProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    ins: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    kbd: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    label: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMLabelProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMLabelProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    li: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMListItemProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMListItemProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    main: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    mark: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    nav: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    ol: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    optgroup: {
        (): never;
        displayName?: string;
    };
    option: {
        (): never;
        displayName?: string;
    };
    p: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    pre: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    s: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    section: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
    select: {
        (): never;
        displayName?: string;
    };
    span: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    strong: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    sub: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    sup: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    textarea: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMTextAreaProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMTextAreaProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    u: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, TextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, TextStylePropsBase, {}>;
    ul: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, ViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, StackStyleBase, {}>;
};
export {};
//# sourceMappingURL=html.native.d.ts.map