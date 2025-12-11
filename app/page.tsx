import Header from '@components/Header';
import { getCurrentUser } from '@lib/auth';
import { redirect } from 'next/navigation';
import HomeContent from '@components/HomeContent';

export default async function Home() {

    const user = await getCurrentUser();

    if (!user) {
        return redirect('/auth');
    }

    return (
        <div className="flex min-h-screen font-sans">
            <main className="flex flex-col sm:items-start w-full">
                <Header />
                <HomeContent user={user} />
            </main>
        </div>
    );
}
