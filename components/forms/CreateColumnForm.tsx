import { createColumn } from '@/app/actions/columns';
import { useActionState, useEffect } from 'react';
import BaseInput from '@components/ui/BaseInput';
import SubmitButton from '@components/buttons/SubmitButton';

interface CreateColumnFormProps {
    readonly boardId: number;
    readonly onClose: () => void;
}

export default function CreateColumnForm({ boardId, onClose }: CreateColumnFormProps) {

    const createColumnWithBoardId = createColumn.bind(null, {
        boardId: boardId,
    });

    const [state, formAction] = useActionState(createColumnWithBoardId, {});

    useEffect(() => {
        if (state?.success) {
            onClose();
        }
    }, [state.success, onClose]);

    return (
        <form action={formAction} className="flex flex-col gap-2">
            <BaseInput
                name="name"
                label="Name *"
                placeholder="Enter board name"
                error={state?.properties}
                defaultValue={state.form?.name}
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
