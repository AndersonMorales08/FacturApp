import type { ReactNode } from 'react';
import './TextField.css';

type TextFieldProps = {
    label: string;
    type?: 'text' | 'password' | 'email';
    placeholder?: string;
    icon?: ReactNode;
    endAdornment?: ReactNode;
}

export function TextField({
    label,
    type = 'text',
    placeholder,
    icon,
    endAdornment
}: TextFieldProps) {
    return (
        <label className="field">
            <span className="field__label">{label}</span>
            <span className="field__control">
                {icon}
                <input
                    className="field__input"
                    type={type}
                    placeholder={placeholder}
                />
                {endAdornment}
            </span>
        </label>
    )
}