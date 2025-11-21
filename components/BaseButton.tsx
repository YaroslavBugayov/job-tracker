import { ButtonHTMLAttributes, ReactNode } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    readonly children: ReactNode;
    readonly variant?: 'primary' | 'secondary';
    readonly size?: 'small' | 'medium' | 'large';
}

export default function BaseButton({
                                       children,
                                       variant = 'primary',
                                       size = 'medium',
                                       ...props
                                   }: Props) {

    const base = 'bg-[var(--sunset-1)] text-white p-3 rounded-lg hover:cursor-pointer';
    const variants = {
        primary: 'bg-[var(--sunset-1)] hover:bg-[var(--sunset-1-darker)]',
        secondary: 'bg-[var(--sunset-2)] hover:bg-[var(--sunset-2-darker)]',
    };
    const sizes = {
        small: 'p-2',
        medium: 'p-3',
        large: 'p-4',
    };

    return (
        <button className={`${base} ${variants[variant]} ${sizes[size]}`} {...props}>
            {children}
        </button>
    );
}
