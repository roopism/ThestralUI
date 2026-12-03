import type { ThestralUIComponentState } from '../types.js';
type PseudoState = {
    hover?: boolean;
    press?: boolean;
    focus?: boolean;
    groups?: Record<string, {
        hover?: boolean;
        press?: boolean;
        focus?: boolean;
    }>;
};
export declare function extractPseudoState(state: ThestralUIComponentState): PseudoState;
export {};
//# sourceMappingURL=extractPseudoState.d.ts.map