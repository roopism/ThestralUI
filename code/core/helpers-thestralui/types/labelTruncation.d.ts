import type { TextProps } from '@thestralui/web';
export declare function labelTruncation({ ellipsis, numberOfLines }: Pick<TextProps, 'ellipsis' | 'numberOfLines'>, env: {
    largeText?: boolean;
}): {
    readonly textOverflow: 'ellipsis';
    readonly whiteSpace?: "nowrap" | undefined;
    readonly overflow?: "hidden" | undefined;
    readonly maxWidth?: "100%" | undefined;
} | undefined;
//# sourceMappingURL=labelTruncation.d.ts.map