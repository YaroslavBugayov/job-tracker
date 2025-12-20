'use client';

import BaseButton from '../ui/BaseButton';
import { Board, User } from '@prisma/client';
import UpsertBoardModal from '@components/modals/UpsertBoardModal';
import { useModal } from '@lib/hooks/use-modal';
import BoardCard from '@components/cards/BoardCard';

interface HomeContentProps {
    readonly user: User;
    readonly boards: Board[];
}

export default function HomeContent({ user, boards }: HomeContentProps) {

    const { isOpen, open, close } = useModal();

    return (
        <div className="flex flex-col w-full p-4">
            {user && (
                <div className="flex flex-col w-full items-center">
                    <h1 className="text-2xl font-bold">Welcome back {user.name}</h1>

                    <div className={"flex flex-col gap-3 pt-4"}>
                        <h2 className="text-xl">Pick or create kanban board</h2>

                        {
                            boards.map((board) => (
                                <BoardCard key={board.id} board={board} />
                            ))
                        }

                        <BaseButton variant={'sunset-5'} onClick={open}>
                            Create board
                        </BaseButton>
                    </div>
                </div>
            )}

            <UpsertBoardModal isOpen={isOpen} user={user} onClose={close} />
        </div>
    );
};
