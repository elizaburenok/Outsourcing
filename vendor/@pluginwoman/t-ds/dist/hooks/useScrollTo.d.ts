export type ScrollTarget = Element | null | string | {
    current: Element | null;
};
export interface ScrollToElementOptions extends ScrollIntoViewOptions {
    /** Позиция цели во viewport. По умолчанию — по центру, как в промо-лендингах. */
    block?: ScrollLogicalPosition;
    /** Плавность прокрутки. По умолчанию — нативная плавная анимация браузера. */
    behavior?: ScrollBehavior;
}
/**
 * Прокручивает страницу к любому DOM-элементу, ref или CSS-селектору.
 * Цель может быть динамической: передайте callback в обработчик клика.
 */
export declare const scrollToElement: (target: ScrollTarget, options?: ScrollToElementOptions) => void;
/**
 * Возвращает обработчик для назначения любому кликабельному элементу.
 */
export declare const useScrollTo: (target: ScrollTarget, options?: ScrollToElementOptions) => (() => void);
