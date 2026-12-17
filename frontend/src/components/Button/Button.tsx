import type { ReactNode } from 'react'
import './Button.css'

type ButtonProps = {
    children: ReactNode
    type?: 'button' | 'submit'
    variant?: 'primary' | 'outline'
}

export function Button({
    children,
    type = 'button',
    variant = 'primary'
}: ButtonProps) {
    return (
        <button
            type={type}
            className={`btn btn--${variant}`}>
            {children}
        </button>
    )
} 