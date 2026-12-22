import React from 'react';
import './stepper.css';
export interface StepperProps {
    /** Текущее значение (controlled) */
    value: number;
    /** Коллбэк при изменении значения */
    onChange: (next: number) => void;
    /** Минимальное значение
     * @default 0 */
    min?: number;
    /** Максимальное значение
     * @default 999 */
    max?: number;
    /** Шаг изменения
     * @default 1 */
    step?: number;
    /** Размер компонента
     * @default "s" */
    size?: 's' | 'm';
    /** Блокирует изменение значения
     * @default false? */
    disabled?: boolean;
    /** Только чтение — отображает значение без возможности изменения
     * @default false */
    readonly?: boolean;
    /** Дополнительный CSS-класс */
    className?: string;
}
export declare const Stepper: React.FC<StepperProps>;
