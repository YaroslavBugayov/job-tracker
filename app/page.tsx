import { getCurrentUser } from '@lib/auth';
import { redirect } from 'next/navigation';
import HomeContent from '@components/content/HomeContent';
import Header from '@components/Header';
import { getBoards } from '@/app/actions/boards';

export default async function Home() {

    const user = await getCurrentUser();

    if (!user) {
        return redirect('/auth');
    }

    const boards = await getBoards(user.id);

    return (
        <div className="flex min-h-screen font-sans">
            <main className="flex flex-col sm:items-start w-full">
                <Header user={user} />
                <HomeContent user={user} boards={boards ?? []} />
            </main>
        </div>
    );
}
