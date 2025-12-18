import Link from 'next/link';
import ProfilePopover from '@components/popovers/ProfilePopover';
import { getCurrentUser } from '@lib/auth';
import { ReactNode } from 'react';

interface HeaderProps {
    readonly content?: ReactNode;
}

export default async function Header({ content }: HeaderProps) {

    const user = await getCurrentUser();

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
