import { Card } from '@prisma/client';
import { useActionState, useEffect } from 'react';
import BaseInput from '@components/ui/BaseInput';
import SubmitButton from '@components/buttons/SubmitButton';
import { upsertCard } from '@/app/actions/cards';
import { UpsertCardActionState } from '@/app/actions/cards.types';

interface UpsertCardFormProps {
    readonly onClose: () => void;
    readonly columnId: number;
    readonly card?: Card;
}

export default function UpsertCardForm({ onClose, columnId, card }: UpsertCardFormProps) {

    const upsertCardWithData = upsertCard.bind(null, {
        columnId: columnId,
        cardId: card?.id,
    });

    const initialState: UpsertCardActionState = {
        form: {
            title: card?.title ?? '',
            description: card?.description ?? '',
            link: card?.link ?? '',
        },
    };

    const [state, formAction] = useActionState(upsertCardWithData, initialState);

    useEffect(() => {
        if (state?.success) {
            onClose();
        }
    }, [state.success, onClose]);

    return (
        <form action={formAction} className="flex flex-col gap-2">
            <BaseInput
                name="title"
                label="Title *"
                placeholder="Enter board title"
                error={state?.properties}
                defaultValue={state.form?.title}
            />

            <BaseInput
                name="description"
                label="Description"
                placeholder="Enter board description"
                error={state?.properties}
                defaultValue={state.form?.description}
            />

            <BaseInput
                name="link"
                label="Link"
                placeholder="Enter board link"
                error={state?.properties}
                defaultValue={state.form?.link}
            />

            {state?.errors && (
                <p className="text-red-600">{state.errors[0]}</p>
            )}

            <div className="flex gap-3 justify-end">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-(--text-secondary) hover:text-(--text-primary) hover:cursor-pointer transition-colors"
                >
                    Cancel
                </button>

                <SubmitButton />
            </div>
        </form>
    )
};