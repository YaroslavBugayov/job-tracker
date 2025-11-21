import Header from '@components/Header';
import { auth } from '@lib/auth';
import { redirect } from 'next/navigation';

export default async function Home() {

    const session = await auth();

    if (!session?.user) {
        return redirect('/auth');
    }

    return (
        <div className="flex min-h-screen font-sans">
            <main className="flex sm:items-start w-full justify-between">
                <Header />
            </main>
        </div>
    );
}
