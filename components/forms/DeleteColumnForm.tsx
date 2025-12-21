import { useState, useTransition } from 'react';
import BaseButton from '@components/ui/BaseButton';
import { deleteColumn } from '@/app/actions/columns';

interface DeleteColumnFormProps {
    readonly columnId: number;
}

export default function DeleteColumnForm({ columnId }: DeleteColumnFormProps) {

    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState<string>();

    const handleDeleteBoard = () => {
        startTransition(async () => {
            const result = await deleteColumn(columnId);
            if (!result.success) {
                setError(result.error);
            }
        });
    };

    return (
        <div className="flex flex-col gap-2">
            {error && <p className="text-red-500">{error}</p>}
            <div className="flex justify-end pt-2">
                <BaseButton onClick={handleDeleteBoard} disabled={isPending} size="small" variant="red">
                    {isPending ? 'Deleting...' : 'Delete'}
                </BaseButton>
            </div>
        </div>
    );
};