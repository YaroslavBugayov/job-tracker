import prisma from '@/prisma/prisma';
import Header from '@components/Header';
import BoardPopover from '@components/popovers/BoardPopover';

interface BoardPageProps {
    readonly params: Promise<{ id: string }>;
}

export default async function BoardPage({ params }: BoardPageProps) {

    const { id } = await params;

    const board = !!id ? await prisma.board.findUnique({
        where: {
            id: Number(id)
        }
    }) : null;

    const headerContent = (
        <BoardPopover description={board?.description}>
            <h2 className="p-2 hover:text-(--text-secondary) hover:cursor-pointer">{board?.name}</h2>
        </BoardPopover>
    )

    return (
        <div>
            <Header content={headerContent} />

            <main className="p-4 h-full w-full">

            </main>
        </div>
    );
};
