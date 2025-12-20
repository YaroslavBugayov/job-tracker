import { InputHTMLAttributes } from 'react';

interface BaseInputProps extends InputHTMLAttributes<HTMLInputElement> {
    readonly name: string;
    readonly label?: string;
    readonly placeholder?: string;
    readonly error?: Record<string, { errors: string[] } | undefined>;
}

export default function BaseInput({ name, label, placeholder, error, ...props }: BaseInputProps) {

    return (
        <div className="flex flex-col gap-2">
            <label className="text-(--text-secondary) block">
                {label}
            </label>
            <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={placeholder}
                name={name}
                {...props}
            />
            {
                error && error[name]?.errors && error[name].errors.length > 0 && (
                    error[name].errors.map((error, index) => (
                        <p className="text-red-500 text-sm" key={`error-${index}-${error}`}>
                            {error}
                        </p>
                    ))
                )
            }
        </div>
    );
}