'use client'
import BaseButton from '@components/ui/BaseButton';
import { signIn, signOut } from '@lib/auth';

interface Props {
    readonly type: 'signIn' | 'signOut'
}

export default function GoogleAuthButton({ type }: Props) {

    return (
        <BaseButton onClick={() =>
            type === 'signIn'
                ? signIn('google', { callbackUrl: '/' })
                : signOut()
        }>
            {type === 'signIn' ? 'Sign In with Google' : 'Sign Out'}
        </BaseButton>
    );
}
