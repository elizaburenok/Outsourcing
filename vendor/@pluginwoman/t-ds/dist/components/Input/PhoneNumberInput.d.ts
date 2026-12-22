import React from 'react';
interface PhoneNumberInputProps {
    className: string;
    value?: string | null;
    onChange?: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
    inputRef?: React.Ref<HTMLInputElement>;
}
export declare const PhoneNumberInput: React.FC<PhoneNumberInputProps>;
export {};
