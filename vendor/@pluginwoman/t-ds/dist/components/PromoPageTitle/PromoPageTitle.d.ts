import React from 'react';
export interface PromoPageTitleProps {
    /** Текст заголовка
     * @default "Text 5XL" */
    children?: React.ReactNode;
    /** Дополнительный CSS-класс
     * @default "" */
    className?: string;
}
/**
 * Заголовок промо-страницы: 5XL на desktop и 3XL на адаптиве до 1023px включительно.
 */
export declare const PromoPageTitle: React.FC<PromoPageTitleProps>;
