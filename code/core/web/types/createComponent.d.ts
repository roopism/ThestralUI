import React from 'react';
import type { StaticConfig, ThestralUIComponent, ThestralUIComponentState, ThestralUIElement } from './types.js';
type ComponentSetState = React.Dispatch<React.SetStateAction<ThestralUIComponentState>>;
export declare const componentSetStates: Set<ComponentSetState>;
export declare function createComponent<ComponentPropTypes extends Record<string, any> = {}, Ref extends ThestralUIElement = ThestralUIElement, BaseProps = never, BaseStyles extends object = never>(staticConfig: StaticConfig): ThestralUIComponent<ComponentPropTypes, Ref, BaseProps, BaseStyles, {}>;
export {};
//# sourceMappingURL=createComponent.d.ts.map