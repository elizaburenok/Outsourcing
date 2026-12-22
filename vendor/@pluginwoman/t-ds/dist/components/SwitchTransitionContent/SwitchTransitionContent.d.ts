import React, { type ReactNode } from 'react';
import './switch-transition-content.css';
export interface SwitchTransitionContentProps {
    children: ReactNode;
    /** Value for the data-at attribute. */
    dataAt?: string;
}
declare function SwitchTransitionContentComponent({ children, dataAt, }: SwitchTransitionContentProps): import("react/jsx-runtime").JSX.Element;
export declare const SwitchTransitionContent: React.MemoExoticComponent<typeof SwitchTransitionContentComponent>;
export {};
