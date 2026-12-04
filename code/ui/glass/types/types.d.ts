import type { ColorTokens, GetProps, SpaceTokens, ThemeTokens } from '@thestralui/core';
import type { YStack } from '@thestralui/stacks';
export type GlassExtraProps = {
    /** `regular` frosts the backdrop; `clear` lets more of it through. Default `regular`. */
    glassStyle?: 'regular' | 'clear';
    /** Theme or color token that tints the material. */
    tint?: ColorTokens | ThemeTokens;
    /** iOS 26 Liquid Glass responds to touch. Other platforms ignore it. */
    interactive?: boolean;
    /** Theme or color token drawn when no material is available or transparency is reduced. Default `$background`. */
    surface?: ColorTokens | ThemeTokens;
};
export type GlassProps = Omit<GetProps<typeof YStack>, keyof GlassExtraProps> & GlassExtraProps;
export type GlassGroupExtraProps = {
    /** Space token: how close Liquid Glass children get before they merge. */
    spacing?: SpaceTokens;
};
export type GlassGroupProps = Omit<GetProps<typeof YStack>, 'spacing'> & GlassGroupExtraProps;
//# sourceMappingURL=types.d.ts.map