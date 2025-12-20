'use client';

import { Board, Column, User } from '@prisma/client';
import Header from '@components/Header';
import BoardPopover from '@components/popovers/BoardPopover';
import ColumnCard from '@components/cards/ColumnCard';

interface BoardContentProps {
    readonly board: Board;
    readonly user: User;
    readonly columns: Column[];
}

export default function BoardContent({ board, user, columns }: BoardContentProps) {

    const headerContent = (
        <BoardPopover description={board?.description} user={user} board={board}>
            <h2 className="p-2 hover:text-text-secondary hover:cursor-pointer">{board?.name}</h2>
        </BoardPopover>
    )

    return (
        <div className="flex flex-col h-full w-full">
            <Header content={headerContent} user={user} />

            <main className="p-4 h-full w-full">
                <div className="flex h-full gap-2 divide-x divide-text-secondary divide-">
                    {
                        columns.map(column => (
                            <div key={column.id} className="flex h-full gap-2 pr-2">
                                <ColumnCard column={column} />
                            </div>
                        ))
                    }
                </div>
            </main>
        </div>
    );
}
