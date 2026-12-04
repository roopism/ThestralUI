import type { LegendListProps, LegendListRef } from '@legendapp/list/react';
import type { ViewStyle } from '@thestralui/react-native-types';
import type { CSSProperties, Ref } from 'react';
export type FastListRef = Pick<LegendListRef, 'scrollToOffset' | 'scrollToIndex'>;
export type FastListProps<Item> = Pick<LegendListProps<Item>, 'estimatedItemSize' | 'getFixedItemSize' | 'getItemType' | 'extraData' | 'horizontal' | 'keyExtractor' | 'showsHorizontalScrollIndicator' | 'showsVerticalScrollIndicator'> & {
    data: readonly Item[];
    renderItem: NonNullable<LegendListProps<Item>['renderItem']>;
    ItemSeparatorComponent?: LegendListProps<Item>['ItemSeparatorComponent'] | null;
    style?: CSSProperties & ViewStyle;
    dir?: 'ltr' | 'rtl';
    accessibilityLabel?: string;
    indicatorStyle?: 'black' | 'white' | 'default';
    onRefresh?: () => void;
    refreshing?: boolean;
    ref?: Ref<FastListRef>;
};
export declare function useListDefaults<Item>({ ref, horizontal, ItemSeparatorComponent, estimatedItemSize, indicatorStyle, ...props }: FastListProps<Item>, localRef?: Ref<FastListRef>): {
    extraData?: any;
    getFixedItemSize?: ((item: Item, index: number, type: string | undefined) => number | undefined) | undefined;
    getItemType?: ((item: Item, index: number) => string | undefined) | undefined;
    keyExtractor?: ((item: Item, index: number) => string) | undefined;
    showsHorizontalScrollIndicator?: boolean;
    showsVerticalScrollIndicator?: boolean;
    data: readonly Item[];
    renderItem: (props: import("@legendapp/list/react").LegendListRenderItemProps<Item, string | undefined>) => React.ReactNode;
    style?: CSSProperties & ViewStyle;
    dir?: 'ltr' | 'rtl';
    accessibilityLabel?: string;
    onRefresh?: () => void;
    refreshing?: boolean;
    ref: (node: FastListRef | null) => void;
    horizontal: boolean | undefined;
    estimatedItemSize: number;
    ItemSeparatorComponent: import("react").ComponentType<{
        leadingItem: Item;
    }> | undefined;
    indicatorStyle: "black" | "default" | "white";
};
//# sourceMappingURL=shared.d.ts.map