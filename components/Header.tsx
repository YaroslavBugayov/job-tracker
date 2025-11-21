import GoogleAuthButton from '@components/GoogleAuthButton';

export default function Header() {
    return (
        <header className="flex py-8 px-8 bg-[var(--foreground)] sm:items-start w-full justify-between">
            <h1>Job Tracker</h1>
            <GoogleAuthButton type={'signOut'} />
        </header>
    );
}
