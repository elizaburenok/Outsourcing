import React from 'react';
import { PromoPageBannerAibItem } from './PromoPageBannerAib';
import './promo-page-banner.css';
export interface PromoPageBannerProps {
    /** Заголовок баннера. Размер переключается автоматически: 5XL на десктопе, 3XL на адаптиве
     * @default "Text 5XL" */
    title?: React.ReactNode;
    /** Описание баннера. Размер переключается автоматически: XL на десктопе, M на адаптиве
     * @default "Text XL" */
    description?: React.ReactNode;
    /** Текст кнопки действия
     * @default "Text M" */
    buttonLabel?: React.ReactNode;
    /** Произвольный элемент-изображение */
    image?: React.ReactNode;
    /** URL изображения (имеет приоритет над `image`) */
    imageSrc?: string;
    /** Alt-текст изображения
     * @default "" */
    imageAlt?: string;
    /** Показывает блок с изображением
     * @default true */
    hasImage?: boolean;
    /** Показывает описание
     * @default true */
    hasDescription?: boolean;
    /** Показывает кнопку действия
     * @default true */
    hasButton?: boolean;
    /** Показывает навигацию внутри баннера
     * @default true */
    hasNavigation?: boolean;
    /** Управляет вылетом изображения за границы баннера
     * @default "hidden" */
    imageOverflow?: 'hidden' | 'visible';
    /** Способ вписывания изображения
     * @default "contain" */
    imageObjectFit?: 'contain' | 'cover';
    /** Позиция изображения внутри блока */
    imageObjectPosition?: string;
    /** Колбэк при нажатии на кнопку */
    onButtonClick?: () => void;
    /** Показывает блок преимуществ AIB
     * @default false */
    hasAib?: boolean;
    /** Пункты блока AIB: от 2 до 4 элементов */
    aibItems?: PromoPageBannerAibItem[];
    /** Показывает иконки в пунктах AIB
     * @default false */
    hasAibIcons?: boolean;
    /** Показывает дескрипторы в пунктах AIB
     * @default false */
    hasAibDescriptions?: boolean;
    /** Дополнительный CSS-класс
     * @default "" */
    className?: string;
}
/**
 * Крупный визуальный блок, выполняющий роль хедера для промо-страниц, онбордингов и других
 * контекстных страниц банка. Предназначен для создания первого впечатления и донесения главного сообщения.
 */
export declare const PromoPageBanner: React.FC<PromoPageBannerProps>;
