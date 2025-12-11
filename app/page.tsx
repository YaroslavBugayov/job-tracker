import Header from '@components/Header';
import { getCurrentUser } from '@lib/auth';
import { redirect } from 'next/navigation';
import BaseButton from '@components/ui/BaseButton';

export default async function Home() {

    const user = await getCurrentUser();

    if (!user) {
        return redirect('/auth');
    }

    return (
        <div className="flex min-h-screen font-sans">
            <main className="flex flex-col sm:items-start w-full">
                <Header />

                <div className="flex flex-col w-full p-4">
                    {user && (
                        <div className="flex flex-col w-full items-center">
                            <h1 className="text-2xl font-bold">Welcome back {user.name}</h1>

                            <div className={"flex flex-col gap-3 pt-4"}>
                                <h2 className="text-xl font-bold">Pick or create kanban board</h2>
                                <BaseButton variant={'sunset-5'}>Create board</BaseButton>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
