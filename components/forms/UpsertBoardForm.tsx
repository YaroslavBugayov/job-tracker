import BaseInput from '@components/ui/BaseInput';
import { useActionState, useEffect } from 'react';
import { UpsertBoardActionState } from '@/app/actions/boards.types';
import { upsertBoard } from '@/app/actions/boards';
import SubmitButton from '@components/buttons/SubmitButton';
import { Board, User } from '@prisma/client';

interface UpsertBoardFormProps {
    readonly user: User;
    readonly board?: Board;
    readonly onClose: () => void;
}

export default function UpsertBoardForm({ user, board, onClose }: UpsertBoardFormProps) {

    const upsertBoardWithUserId = upsertBoard.bind(null, {
        userId: user.id,
        boardId: board?.id,
    });

    const initialState: UpsertBoardActionState = {
        form: {
            name: board?.name || '',
            description: board?.description || '',
        }
    };

    const [state, formAction] = useActionState(upsertBoardWithUserId, initialState);

    useEffect(() => {
        if (state?.success) {
            onClose();
        }
    }, [state.success, onClose]);

    return (
        <form action={formAction} className="flex flex-col gap-2" key={board?.id || 'new'}>
            <BaseInput
                name="name"
                label="Name *"
                placeholder="Enter board name"
                error={state?.properties}
                defaultValue={state.form?.name}
            />

            <BaseInput
                name="description"
                label="Description"
                placeholder="Enter board description"
                error={state?.properties}
                defaultValue={state.form?.description}
            />

            <div className="flex gap-3 justify-end">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-(--text-secondary) hover:text-(--text-primary) hover:cursor-pointer transition-colors"
                >
                    Скасувати
                </button>

                <SubmitButton />
            </div>
        </form>
    );
};
