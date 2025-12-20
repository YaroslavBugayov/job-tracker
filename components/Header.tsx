import Link from 'next/link';
import ProfilePopover from '@components/popovers/ProfilePopover';
import { ReactNode } from 'react';
import { User } from '@prisma/client';

interface HeaderProps {
    readonly content?: ReactNode;
    readonly user: User;
}

export default function Header({ content, user }: HeaderProps) {

    return (
        <header className="flex py-4 px-8 bg-foreground items-center w-full justify-between">
            <Link href={'/'}>
                <h1 className="hover:text-(--text-secondary)">Job Tracker</h1>
            </Link>

            {content}

            {
                user &&
                <ProfilePopover user={user} />
            }
        </header>
    );
}
