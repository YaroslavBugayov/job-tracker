'use client';

import { signOut } from '@lib/auth';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface ProfilePopoverProps {
    readonly user: {
        readonly name: string | null;
        readonly email: string;
        readonly image: string | null;
    };
}

export default function ProfilePopover({ user }: ProfilePopoverProps) {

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

    return (
        <div className="relative h-12" ref={popoverRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="rounded-full focus:outline-none focus:ring-2 focus:ring-(--sunset-5)"
            >
                <Image
                    width={48}
                    height={48}
                    className="rounded-full cursor-pointer hover:opacity-80 transition-opacity"
                    src={user.image || '/images/user-no-image.png'}
                    alt="Profile"
                />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-50 overflow-hidden">
                    <div className="px-4 py-3 border-b bg-gray-50">
                        <p className="text-(--text-dark) font-medium text-sm truncate">{user.name}</p>
                        <p className="text-xs text-gray-600 truncate">{user.email}</p>
                    </div>

                    <button
                        className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 transition-colors font-medium hover:cursor-pointer"
                        onClick={() => signOut({ callbackUrl: '/auth' })}
                    >
                        Sign out
                    </button>
                </div>
            )}
        </div>
    );
}