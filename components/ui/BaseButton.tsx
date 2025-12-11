import { ButtonHTMLAttributes, ReactNode } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    readonly children: ReactNode;
    readonly variant?: 'sunset-1' | 'sunset-2' | 'sunset-3' | 'sunset-4' | 'sunset-5' | 'sunset-6';
    readonly size?: 'small' | 'medium' | 'large';
}

export default function BaseButton({
                                       children,
                                       variant = 'sunset-1',
                                       size = 'medium',
                                       ...props
                                   }: Props) {

    const base = 'bg-[var(--sunset-1)] text-white rounded-lg hover:cursor-pointer';
    const variants = {
        'sunset-1': 'bg-[var(--sunset-1)] hover:bg-[var(--sunset-1-darker)]',
        'sunset-2': 'bg-[var(--sunset-2)] hover:bg-[var(--sunset-2-darker)]',
        'sunset-3': 'bg-[var(--sunset-3)] hover:bg-[var(--sunset-3-darker)]',
        'sunset-4': 'bg-[var(--sunset-4)] hover:bg-[var(--sunset-4-darker)]',
        'sunset-5': 'bg-[var(--sunset-5)] hover:bg-[var(--sunset-5-darker)] !text-(--text-dark)',
        'sunset-6': 'bg-[var(--sunset-6)] hover:bg-[var(--sunset-6-darker)] !text-(--text-dark)',
    };
    const sizes = {
        small: 'py-2 px-4 text-lg',
        medium: 'py-3 px-5 text-xl',
        large: 'py-4 px-6 text-xl',
    };

    return (
        <button className={`font-semibold tracking-wider ${base} ${variants[variant]} ${sizes[size]}`} {...props}>
            {children}
        </button>
    );
}
