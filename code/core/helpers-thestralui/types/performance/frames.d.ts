export type FrameDrop = {
    kind: 'frame-drop';
    startTime: number;
    duration: number;
    droppedFrames: number;
};
/** Estimate missed JS animation frames during a caller-owned observation window. */
export declare function startFrameObserver(onDrop: (event: FrameDrop) => void, frameBudgetMs?: number): () => void;
//# sourceMappingURL=frames.d.ts.map