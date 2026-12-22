import React from 'react';
import './tooltip.css';
type TooltipPlacement = 'right' | 'left';
export interface TooltipProps {
    /** Элемент-триггер, при наведении или фокусе на который появляется подсказка */
    trigger: React.ReactNode;
    /** Содержимое подсказки */
    children: React.ReactNode;
    /** Заголовок, отображаемый в шапке BottomSheet на мобильном. На десктопе не используется. */
    title?: React.ReactNode;
    /** Предпочтительное положение подсказки относительно триггера.
     * Если у края viewport недостаточно места, сторона автоматически меняется.
     * @default "right" */
    placement?: TooltipPlacement;
    /** Контролируемое состояние видимости. Если передан — компонент переходит в controlled mode */
    isOpen?: boolean;
    /** Начальное состояние для неконтролируемого режима
     * @default false */
    defaultOpen?: boolean;
    /** Колбэк при изменении видимости */
    onOpenChange?: (isOpen: boolean) => void;
    /** Дополнительный CSS-класс для обёртки
     * @default "" */
    className?: string;
}
/**
 * Всплывающая подсказка, появляющаяся при наведении или фокусе на элемент-триггер.
 * На мобильном (≤600px) открывается как BottomSheet.
 */
export declare const Tooltip: React.FC<TooltipProps>;
export {};
