import GoogleAuthButton from '@components/buttons/GoogleAuthButton';
import { auth } from '@lib/auth';
import { redirect } from 'next/navigation';

export default async function AuthPage() {

    const session = await auth();

    if (session?.user) {
        return redirect('/');
    }

    return (
        <main className={'flex flex-col items-center justify-center h-screen'}>
            <div className={'flex flex-col justify-center items-center gap-2 bg-[var(--foreground)] w-xl h-64 p-3 rounded-2xl'}>
                <h1>Welcome</h1>
                <GoogleAuthButton type={'signIn'} />
            </div>
        </main>
    );
}
