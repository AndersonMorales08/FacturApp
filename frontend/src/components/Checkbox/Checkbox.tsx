import './Checkbox.css'

type CheckboxProps = {
    label: string
}

export function Checkbox({ label }: CheckboxProps) {
    return (
        <label className="checkbox">
            <input type="checkbox" className="checkbox__input"/>
            <span>{label}</span>
        </label>
    )
}