import { Column } from '@prisma/client';
import { Edit2 } from 'lucide-react';
import { useModal } from '@lib/hooks/use-modal';
import UpsertColumnModal from '@components/modals/UpsertColumnModal';

interface ColumnCardProps {
    readonly column: Column;
}

export default function ColumnCard({ column }: ColumnCardProps) {

    const { isOpen, open, close } = useModal();

    return (
        <>
            <div className="w-80 p-2 flex flex-col gap-2">
                <h3 className="border-b-text-secondary border-b pb-2 flex justify-between items-center gap-2">
                    {column.name}
                    <Edit2
                        size={16}
                        onClick={open}
                        className="text-text-secondary hover:text-text-primary hover:cursor-pointer transition-colors"
                    />
                </h3>
                <div>

                </div>
            </div>

            <UpsertColumnModal isOpen={isOpen} onClose={close} boardId={column.boardId} column={column} />
        </>
    )
}
