'use client';

import Modal from '@components/ui/Modal';
import createBoard from '@/app/actions/boards';
import SubmitButton from '@components/buttons/SubmitButton';
import BaseInput from '@components/ui/BaseInput';
import { User } from '@prisma/client';
import { useActionState, useEffect } from 'react';

interface CreateBoardModalProps {
    readonly isOpen: boolean;
    readonly user: User;
    readonly onClose: () => void;
}

// todo fix fields resetting
// todo display all errors
export default function CreateBoardModal({ isOpen, user, onClose }: CreateBoardModalProps) {

    const createBoardWithUserId = createBoard.bind(null, user.id);
    const [state, formAction] = useActionState(createBoardWithUserId, {});

    useEffect(() => {
        if (state?.success) {
            onClose();
        }
    }, [state.success]);

    return (
        <Modal title="Create Board" isOpen={isOpen} onClose={onClose}>
            <form action={formAction} className="flex flex-col gap-2">
                <BaseInput name="name" label="Name" placeholder="Enter board name" error={state?.properties}/>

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
