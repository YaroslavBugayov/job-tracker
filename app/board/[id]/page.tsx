import prisma from '@/prisma/prisma';

interface BoardPageProps {
    readonly params: Promise<{ id: string }>;
}

export default async function BoardPage({ params }: BoardPageProps) {

    const { id } = await params;

    const board = !!id ? await prisma.board.findUnique({
        where: {
            id: Number(id)
        }
    }) : undefined;

    console.log(board)

    return null;
};
