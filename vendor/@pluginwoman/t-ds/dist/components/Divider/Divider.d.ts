import React from 'react';
import './divider.css';
export type DividerOrientation = 'top' | 'bottom' | 'left' | 'right';
export type DividerAccessoryPosition = 'start' | 'center' | 'end';
export interface DividerProps {
    /** Положение линии: сверху/снизу — горизонтально, слева/справа — вертикально. @default "top" */
    orientation?: DividerOrientation;
    /** Показывает разрыв для аксессуара. @default false */
    hasAccessory?: boolean;
    /** Произвольный объект в разрыве линии */
    accessory?: React.ReactNode;
    /** Положение аксессуара вдоль линии. @default "center" */
    accessoryPosition?: DividerAccessoryPosition;
    /** Дополнительный CSS-класс */
    className?: string;
}
/** Разделительная линия с опциональным аксессуаром. Размер задаётся контейнером. */
export declare const Divider: React.FC<DividerProps>;
