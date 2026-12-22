import React from 'react';
import './promo-page-steps.css';
export interface PromoPageStep {
    /** Метка шага. Если не задана, показывается `Шаг N`; `false` отключает метку */
    tag?: React.ReactNode | false;
    /** Заголовок шага */
    title: React.ReactNode;
    /** Описание шага */
    description?: React.ReactNode;
    /** Дополнительный контент в левом блоке, например кнопка */
    leftContent?: React.ReactNode;
    /** Произвольное изображение */
    image?: React.ReactNode;
    /** URL изображения, имеет приоритет над `image` */
    imageSrc?: string;
    /** Alt-текст изображения
     * @default "" */
    imageAlt?: string;
}
export interface PromoPageStepsProps {
    /** Заголовок блока
     * @default "Text 5XL" */
    title?: React.ReactNode;
    /** Показывает заголовок блока
     * @default true */
    hasTitle?: boolean;
    /** Массив шагов */
    steps: PromoPageStep[];
    /** Дополнительный CSS-класс
     * @default "" */
    className?: string;
}
/**
 * Вертикальный блок последовательных шагов промо-страницы.
 * На desktop текст располагается слева, изображение — справа; на mobile блоки складываются вертикально.
 */
export declare const PromoPageSteps: React.FC<PromoPageStepsProps>;
