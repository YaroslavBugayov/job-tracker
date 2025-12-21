import { Card, Column } from '@prisma/client';
import { Edit2, Trash } from 'lucide-react';
import UpsertColumnModal from '@components/modals/UpsertColumnModal';
import UpsertCardModal from '@components/modals/UpsertCardModal';
import { useModals } from '@lib/hooks/use-modals';
import ColumnCard from '@components/cards/ColumnCard';
import DeleteColumnModal from '@components/modals/DeleteColumnModal';

interface BoardColumnProps {
    readonly column: Column & {
        cards: Card[];
    };
    readonly columnsCount: number;
    readonly columnOrder: number;
}

export default function BoardColumn({ column, columnsCount, columnOrder }: BoardColumnProps) {

    const { isOpen, open, close } = useModals<'column' | 'card' | 'deleteColumn'>();

    return (
        <>
            <div className="w-80 p-2 flex flex-col gap-2">
                <h3 className="border-b-text-secondary border-b pb-2 flex justify-between items-center gap-2">
                    {column.name}

                    <div className="flex gap-2">
                        <Trash
                            size={16}
                            onClick={() =>open('deleteColumn')}
                            className="text-text-secondary hover:text-text-primary hover:cursor-pointer transition-colors"
                        />

                        <Edit2
                            size={16}
                            onClick={() =>open('column')}
                            className="text-text-secondary hover:text-text-primary hover:cursor-pointer transition-colors"
                        />
                    </div>
                </h3>
                <div className="flex flex-col gap-2">
                    {
                        column.cards.map(card => (
                            <ColumnCard
                                key={card.id}
                                card={card}
                                columnsCount={columnsCount}
                                columnOrder={columnOrder}
                            />
                        ))
                    }

                    <div
                        className="flex items-center justify-center gap-2 cursor-pointer text-text-secondary hover:text-text-primary hover:cursor-pointer transition-colors"
                        onClick={() => open('card')}
                    >
                        Create card
                    </div>
                </div>
            </div>

            <DeleteColumnModal
                isOpen={isOpen('deleteColumn')}
                onClose={close}
                columnId={column.id}
            />

            <UpsertCardModal
                isOpen={isOpen('card')}
                onClose={close}
                columnId={column.id}
            />

            <UpsertColumnModal
                isOpen={isOpen('column')}
                onClose={close}
                boardId={column.boardId}
                column={column}
            />
        </>
    )
}
