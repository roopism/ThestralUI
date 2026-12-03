import type { StrictDOMAnchorProps, StrictDOMButtonProps, StrictDOMImageProps, StrictDOMInputProps, StrictDOMLabelProps, StrictDOMListItemProps, StrictDOMOptionGroupProps, StrictDOMOptionProps, StrictDOMProps, StrictDOMSelectProps, StrictDOMTextAreaProps, StrictDOMVoidProps } from '@thestralui/dom';
import type { StackNonStyleProps, ThestralUIElement, ThestralUITextElement, TextNonStyleProps, WithThemeAndShorthands } from '../types.js';
import type { ThestralUIStyleProps } from './styleTypes.js';
/** regular ThestralUI non-style props win when the strict DOM contract names the same prop */
type MergeHTMLProps<DOMProps, ThestralUIProps, ThestralUINonStyleProps> = Omit<DOMProps, keyof ThestralUINonStyleProps> & ThestralUIProps;
/**
 * The html.* style surface: the web contract from `./styleTypes` (not the
 * react-native-typed `StackStyleBase` / `TextStylePropsBase`) with theme
 * values, shorthands and clause forms, over the regular ThestralUI non-style
 * props per backing kind.
 */
type HtmlStyle = WithThemeAndShorthands<ThestralUIStyleProps>;
type HtmlTextProps = TextNonStyleProps & HtmlStyle;
type HtmlViewProps = StackNonStyleProps & HtmlStyle;
export declare const html: {
    a: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMAnchorProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMAnchorProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    article: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    aside: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    b: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    bdi: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    bdo: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    blockquote: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    br: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMVoidProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMVoidProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    button: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMButtonProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMButtonProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    code: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    del: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    div: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    em: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    fieldset: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    footer: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    form: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    h1: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    h2: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    h3: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    h4: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    h5: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    h6: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    header: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    hr: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMVoidProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMVoidProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    i: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    img: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMImageProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMImageProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    input: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMInputProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMInputProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    ins: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    kbd: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    label: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMLabelProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMLabelProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    li: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMListItemProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMListItemProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    main: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    mark: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    nav: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    ol: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    optgroup: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMOptionGroupProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMOptionGroupProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    option: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMOptionProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMOptionProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    p: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    pre: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    s: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    section: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    select: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMSelectProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMSelectProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
    span: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    strong: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    sub: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    sup: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    textarea: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMTextAreaProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMTextAreaProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    u: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlTextProps, TextNonStyleProps>, ThestralUITextElement, MergeHTMLProps<StrictDOMProps, TextNonStyleProps, TextNonStyleProps>, ThestralUIStyleProps, {}>;
    ul: import("../index.js").ThestralUIComponent<MergeHTMLProps<StrictDOMProps, HtmlViewProps, StackNonStyleProps>, ThestralUIElement, MergeHTMLProps<StrictDOMProps, StackNonStyleProps, StackNonStyleProps>, ThestralUIStyleProps, {}>;
};
export {};
//# sourceMappingURL=html.d.ts.map