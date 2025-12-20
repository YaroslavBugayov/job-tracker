'use client';

import { Dispatch, RefObject, SetStateAction, useEffect, useRef, useState } from 'react';

type ReturnType = {
    isOpen: boolean;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
    popoverRef: RefObject<HTMLDivElement | null>;
}

export const usePopover = (initialState?: boolean): ReturnType => {
    const [isOpen, setIsOpen] = useState(initialState ?? false);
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

    return {
        isOpen,
        setIsOpen,
        popoverRef,
    };
};
