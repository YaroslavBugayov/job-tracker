import { ReactNode } from 'react';

interface ModalProps {
    readonly title: string;
    readonly children: ReactNode;
    readonly isOpen: boolean;
    readonly onClose: () => void;
}

export default function Modal({ title, children, isOpen, onClose }: ModalProps) {

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/70 bg-opacity-50"
                onClick={onClose}
            />

            <div className="relative bg-background rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-auto">
                <div className="flex items-center justify-between bg-foreground p-4 border-b">
                    <h2 className="text-xl font-semibold">{title}</h2>
                    <button
                        onClick={onClose}
                        className="text-(--text-primary) hover:text-(--text-secondary) text-2xl leading-none text-center hover:cursor-pointer"
                    >
                        ⨉
                    </button>
                </div>
                <div className="p-4">
                    {children}
                </div>
            </div>
        </div>
    );
};
