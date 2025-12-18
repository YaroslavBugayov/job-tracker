import Link from 'next/link';
import ProfilePopover from '@components/ProfilePopover';
import { getCurrentUser } from '@lib/auth';

export default async function Header() {

    const user = await getCurrentUser();

    return (
        <header className="flex py-4 px-8 bg-foreground sm:items-start w-full justify-between">
            <Link href={'/'}>
                <h1 className="hover:text-(--text-secondary)">Job Tracker</h1>
            </Link>

            {
                user &&
                <ProfilePopover user={user} />
            }
        </header>
    );
}
