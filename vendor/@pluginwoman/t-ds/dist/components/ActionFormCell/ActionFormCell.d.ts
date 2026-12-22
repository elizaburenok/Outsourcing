import React from 'react';
import './action-form-cell.css';
interface ActionFormCellBaseProps {
    /** Основной текст ячейки */
    title: string;
    /** Дополнительный текст под заголовком */
    description?: string;
    /** Обязательное сообщение при `isError=true` */
    errorMessage?: string;
    /** Левый аксессуар (иконка 24px) */
    left?: React.ReactNode;
    /** Правый аксессуар (спиннер) */
    right?: React.ReactNode;
    /** Расположение ячейки: отдельная или позиция в группе
     * @default "single" */
    variant?: 'single' | 'stack-top' | 'stack-middle' | 'stack-bottom';
    /** Колбэк по клику */
    onClick?: () => void;
    /** Блокирует ячейку
     * @default false */
    isDisabled?: boolean;
    /** Переводит ячейку в состояние ошибки; требует `errorMessage`
     * @default false */
    isError?: boolean;
}
type ActionFormCellProps = ActionFormCellBaseProps & ({
    isError: true;
    errorMessage: string;
} | {
    isError?: false;
    errorMessage?: string;
});
/**
 * Интерактивный элемент действия для форм и списков.
 * Используется как самостоятельный элемент или в сгруппированном стеке.
 */
export declare const ActionFormCell: React.FC<ActionFormCellProps>;
export {};
