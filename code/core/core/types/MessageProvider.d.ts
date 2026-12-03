import { type ReactNode } from 'react';
import english from './messages/en.js';
export type MessageCatalog = typeof english;
export declare function useMessages(): Readonly<MessageCatalog>;
/** Component props override these messages. Omitted entries inherit the enclosing catalog. */
export declare function MessageProvider({ messages, children, }: {
    messages: Partial<MessageCatalog>;
    children?: ReactNode;
}): import("react").JSX.Element;
//# sourceMappingURL=MessageProvider.d.ts.map