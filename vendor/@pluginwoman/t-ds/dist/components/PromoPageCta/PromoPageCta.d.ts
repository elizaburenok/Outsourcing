import React from 'react';
import './promo-page-cta.css';
export type PromoPageCtaVariant = 'form' | 'content';
export interface PromoPageCtaAction {
    label: React.ReactNode;
    onClick?: () => void;
    isDisabled?: boolean;
    isLoading?: boolean;
}
export interface PromoPageCtaProps {
    /** Заголовок левой части блока, рендерится через `PromoPageTitle` */
    title?: React.ReactNode;
    /** Описание левой части блока */
    description?: React.ReactNode;
    /** Вариант правой части: поля или текст с кнопкой
     * @default "form" */
    variant?: PromoPageCtaVariant;
    /** Поля и кнопка формы для варианта `form` */
    children?: React.ReactNode;
    /** Текстовый контент правой части для варианта `content` */
    content?: React.ReactNode;
    /** Кнопка правой части для варианта `content` */
    action?: PromoPageCtaAction;
    /** Контент успешного состояния вместо формы
     * @default false */
    isSuccess?: boolean;
    /** Заголовок успешного состояния
     * @default "Получили вашу заявку" */
    successTitle?: React.ReactNode;
    /** Описание успешного состояния
     * @default "Перезвоним в течение рабочего дня, чтобы уточнить все детали" */
    successDescription?: React.ReactNode;
    /** Кнопка успешного состояния */
    successAction?: PromoPageCtaAction;
    /** Произвольное изображение успешного состояния */
    successImage?: React.ReactNode;
    /** URL изображения успешного состояния, имеет приоритет над `successImage` */
    successImageSrc?: string;
    /** Alt-текст изображения успешного состояния
     * @default "" */
    successImageAlt?: string;
    /** Дополнительный контент успешного состояния */
    successContent?: React.ReactNode;
    /** Дополнительный CSS-класс
     * @default "" */
    className?: string;
}
/**
 * CTA-блок промо-страницы с текстом слева и формой или действием справа.
 * Компонент управляет только компоновкой; состояние и бизнес-логика передаются через props.
 */
export declare const PromoPageCta: React.FC<PromoPageCtaProps>;
