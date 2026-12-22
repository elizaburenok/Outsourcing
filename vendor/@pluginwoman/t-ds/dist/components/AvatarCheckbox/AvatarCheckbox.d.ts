import React from 'react';
import './avatar-checkbox.css';
export type AvatarCheckboxSize = 'm' | 's';
interface AvatarCheckboxProps {
    /** Размер: m = 40px, s = 32px
     * @default "m" */
    size?: AvatarCheckboxSize;
    /** Состояние выбора
     * @default false */
    isChecked?: boolean;
    /** Недоступен для взаимодействия
     * @default false */
    isDisabled?: boolean;
    /** Обработчик клика */
    onClick?: () => void;
    /** Дополнительный CSS-класс */
    className?: string;
}
export declare const AvatarCheckbox: React.FC<AvatarCheckboxProps>;
export {};
