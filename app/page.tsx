import { getCurrentUser } from '@lib/auth';
import { redirect } from 'next/navigation';
import HomeContent from '@components/content/HomeContent';
import prisma from '@/prisma/prisma';
import Header from '@components/Header';

export default async function Home() {

    const user = await getCurrentUser();

    if (!user) {
        return redirect('/auth');
    }

    const boards = await prisma.board.findMany({
        where: {
            userId: user.id,
        },
    });

    return (
        <div className="flex min-h-screen font-sans">
            <main className="flex flex-col sm:items-start w-full">
                <Header user={user} />
                <HomeContent user={user} boards={boards} />
            </main>
        </div>
    );
}
