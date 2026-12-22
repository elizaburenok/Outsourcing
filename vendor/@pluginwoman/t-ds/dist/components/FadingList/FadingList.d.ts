import React, { type ReactNode } from 'react';
import './fading-list.css';
export interface FadingListProps {
    children?: ReactNode;
    className?: string;
    /** Keep content visible on the first render without an entrance animation. */
    disableInitialAnimation?: boolean;
    /** Add and remove children immediately. */
    disableAnimation?: boolean;
    onAfterFadeIn?: (key: string) => void;
    onAfterFadeOut?: (key: string) => void;
    onAfterHeightUp?: () => void;
    onAfterHeightDown?: () => void;
    /** Delay before an entrance starts, in milliseconds. */
    delay?: number;
    dataAt?: string;
    'data-at'?: string;
}
/** Animates keyed children in two phases: height, then opacity. */
export declare const FadingList: React.NamedExoticComponent<FadingListProps>;
