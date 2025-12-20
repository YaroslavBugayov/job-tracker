import prisma from '@/prisma/prisma';
import { getCurrentUser } from '@lib/auth';
import { redirect } from 'next/navigation';
import BoardContent from '@components/content/BoardContent';

interface BoardPageProps {
    readonly params: Promise<{ id: string }>;
}

export default async function BoardPage({ params }: BoardPageProps) {

    const { id } = await params;

    const user = await getCurrentUser();

    if (!user) {
        return redirect('/auth');
    }

    const board = !!id ? await prisma.board.findUnique({
        where: {
            id: Number(id)
        }
    }) : null;

    if (!board) {
        return redirect('/');
    }

    return <BoardContent board={board} user={user} />;
};
