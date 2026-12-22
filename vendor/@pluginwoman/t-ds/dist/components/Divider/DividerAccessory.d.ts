import React from 'react';
export type DividerAccessoryVariant = 'avatar' | 'badge' | 'icon' | 'tag' | 'text-s' | 'text-m';
export interface DividerAccessoryProps {
    /** Вариант аксессуара из библиотеки компонентов */
    variant: DividerAccessoryVariant;
    /** Текст для текстового или Tag-варианта */
    children?: React.ReactNode;
    /** Дополнительный CSS-класс */
    className?: string;
}
/** Примеры аксессуаров для Divider; для произвольного содержимого используй prop `accessory` у Divider. */
export declare const DividerAccessory: React.FC<DividerAccessoryProps>;
