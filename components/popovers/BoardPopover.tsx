'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';

interface BoardPopoverProps {
    readonly children: ReactNode;
    readonly description?: string | null;
}

export default function BoardPopover ({ children, description }: BoardPopoverProps) {

    const [isOpen, setIsOpen] = useState(false);
    const popoverRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const handleCreateColumn = () => {
        setIsOpen(false);
    };

    const handleEditBoardInfo = () => {
        setIsOpen(false);
    };

    const handleDeleteBoard = () => {
        setIsOpen(false);
    };

    const buttons = [
        {
            label: 'Create column',
            onClick: handleCreateColumn,
        },
        {
            label: 'Edit board info',
            onClick: handleEditBoardInfo,
        },
        {
            label: 'Delete board',
            onClick: handleDeleteBoard,
            className: 'text-red-600 hover:bg-red-50',
        },
    ];

    return (
        <div className="relative h-12" ref={popoverRef}>
            <button onClick={() => setIsOpen(!isOpen)}>
                {children}
            </button>

            {isOpen && (
                <div className="absolute right-1/2 translate-x-1/2 mt-2 w-48 bg-white rounded-lg shadow-lg border z-50 overflow-hidden">
                    {
                        description &&
                        <div className="px-4 py-3 border-b bg-gray-50">
                            <p className="text-xs text-gray-600 truncate">{description}</p>
                        </div>
                    }

                    {
                        buttons.map((button, index) => (
                            <button
                                className={`w-full px-4 py-3 text-left text-sm text-(--text-dark) hover:bg-gray-100 transition-colors font-medium hover:cursor-pointer ${button.className}`}
                                onClick={button.onClick}
                                key={`popover-button-${index}`}
                            >
                                {button.label}
                            </button>
                        ))
                    }
                </div>
            )}
        </div>
    );
}
