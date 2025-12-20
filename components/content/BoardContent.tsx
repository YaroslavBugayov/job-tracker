'use client';

import { Board, Column, User } from '@prisma/client';
import Header from '@components/Header';
import BoardPopover from '@components/popovers/BoardPopover';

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
        <div>
            <Header content={headerContent} user={user} />

            <main className="p-4 h-full w-full">
                {
                    columns.map((column) => (
                        <div key={column.id}>
                            <h3>{column.name}</h3>
                        </div>
                    ))
                }
            </main>
        </div>
    );
}
