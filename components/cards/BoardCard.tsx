import { Board } from '@prisma/client';
import { redirect } from 'next/navigation';
import { dateToDottedFormat } from '@lib/utils/date';

interface BoardCardProps {
    readonly board: Board;
}

export default function BoardCard({ board }: BoardCardProps) {
    return (
        <div
            className="flex flex-col gap-2 p-4 rounded-lg bg-sunset-1 hover:bg-sunset-1-darker cursor-pointer"
            onClick={() => redirect(`/board/${board.id}`)}
        >
            <h2>{board.name}</h2>
            <p>{board.description}</p>

            <div className="text-xs text-sunset-6">
                Created at {dateToDottedFormat(board.createdAt)}
            </div>

            <div className="text-xs text-sunset-6">
                Updated at {dateToDottedFormat(board.updatedAt)}
            </div>
        </div>
    );
};
