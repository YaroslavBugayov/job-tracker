'use client';

import BaseButton from './ui/BaseButton';
import { User } from '@prisma/client';
import CreateBoardModal from '@components/modals/CreateBoardModal';
import { useModal } from '@lib/hooks/use-modal';
import { getCurrentUser } from '@lib/auth';

interface HomeContentProps {
    readonly user: User;
}

export default function HomeContent({ user }: HomeContentProps) {

    const { isOpen, open, close } = useModal();

    return (
        <div className="flex flex-col w-full p-4">
            {user && (
                <div className="flex flex-col w-full items-center">
                    <h1 className="text-2xl font-bold">Welcome back {user.name}</h1>

                    <div className={"flex flex-col gap-3 pt-4"}>
                        <h2 className="text-xl font-bold">Pick or create kanban board</h2>
                        <BaseButton variant={'sunset-5'} onClick={open}>
                            Create board
                        </BaseButton>
                    </div>
                </div>
            )}

            <CreateBoardModal isOpen={isOpen} user={user} onClose={close} />
        </div>
    );
};
