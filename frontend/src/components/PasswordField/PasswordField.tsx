import { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { TextField } from '../TextField';

type PasswordFieldProps = {
    label: string;
    placeholder?: string;
}

export function PasswordField({ label, placeholder }: PasswordFieldProps) {
    const [visible, setVisible] = useState(false);

    return (
        <TextField
            label={label}
            type={visible ? 'text' : 'password'}
            placeholder={placeholder}
            icon={<Lock size={18} />}
            endAdornment={
                <button
                    type="button"
                    className="field__toggle"
                    aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    onClick={() => setVisible(!visible)}
                >
                    {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            }
        />
    )
}