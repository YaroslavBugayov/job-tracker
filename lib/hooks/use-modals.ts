'use client';

import { useState } from 'react';

export const useModals = <T extends string>(defaultModal?: T) => {
    const [activeModal, setActiveModal] = useState<T | null>(defaultModal ?? null);

    return {
        isOpen: (modal: T) => modal === activeModal,
        open: (modal: T) => setActiveModal(modal),
        close: () => setActiveModal(null),
    };
};