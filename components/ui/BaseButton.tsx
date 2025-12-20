import { ButtonHTMLAttributes, ReactNode } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    readonly children: ReactNode;
    readonly variant?: 'sunset-1' | 'sunset-2' | 'sunset-3' | 'sunset-4' | 'sunset-5' | 'sunset-6' | 'red';
    readonly size?: 'small' | 'medium' | 'large';
}

export default function BaseButton({
                                       children,
                                       variant = 'sunset-1',
                                       size = 'medium',
                                       ...props
                                   }: Props) {

    const base = 'text-white rounded-lg hover:cursor-pointer';
    const variants = {
        'sunset-1': 'bg-sunset-1 hover:bg-sunset-1-darker',
        'sunset-2': 'bg-sunset-2 hover:bg-sunset-2-darker',
        'sunset-3': 'bg-sunset-3 hover:bg-sunset-3-darker',
        'sunset-4': 'bg-sunset-4 hover:bg-sunset-4-darker',
        'sunset-5': 'bg-sunset-5 hover:bg-sunset-5-darker !text-text-dark',
        'sunset-6': 'bg-sunset-6 hover:bg-sunset-6-darker !text-text-dark',
        'red': 'bg-red-500 hover:bg-red-600',
    };
    const sizes = {
        small: 'py-2 px-4 text-lg',
        medium: 'py-3 px-5 text-xl',
        large: 'py-4 px-6 text-xl',
    };

    return (
        <button
            className={`font-semibold tracking-wider ${base} ${variant ? variants[variant] : ''} ${sizes[size]}`}
            {...props}
        >
            {children}
        </button>
    );
}
