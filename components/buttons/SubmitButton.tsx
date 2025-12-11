'use client';

import BaseButton from '@components/ui/BaseButton';
import { useFormStatus } from 'react-dom';

export default function SubmitButton() {

    const { pending } = useFormStatus();

    return (
        <BaseButton disabled={pending}>
            {pending ? 'Loading...' : 'Submit'}
        </BaseButton>
    );
}