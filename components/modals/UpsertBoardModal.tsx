'use client';

import Modal from '@components/ui/Modal';
import createBoard from '@/app/actions/boards';
import SubmitButton from '@components/buttons/SubmitButton';
import BaseInput from '@components/ui/BaseInput';
import { Board, User } from '@prisma/client';
import { useActionState, useEffect } from 'react';

interface UpsertBoardModalProps {
    readonly isOpen: boolean;
    readonly user: User;
    readonly board?: Board;
    readonly onClose: () => void;
}

// todo fix fields resetting
// todo display all errors
export default function UpsertBoardModal({ isOpen, user, board, onClose }: UpsertBoardModalProps) {

    const createBoardWithUserId = createBoard.bind(null, user.id, board?.id);
    const [state, formAction] = useActionState(createBoardWithUserId, {
        form: {
            name: board?.name || '',
            description: board?.description || '',
        }
    });

    useEffect(() => {
        if (state?.success) {
            onClose();
        }
    }, [state.success]);

    return (
        <Modal title={`${board ? 'Update' : 'Create'} Board`} isOpen={isOpen} onClose={onClose}>
            <form action={formAction} className="flex flex-col gap-2" key={board?.id || 'new'}>
                <BaseInput name="name" label="Name *" placeholder="Enter board name" error={state?.properties}/>

                <BaseInput name="description" label="Description" placeholder="Enter board description" error={state?.properties}/>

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
        </Modal>
    );
};
