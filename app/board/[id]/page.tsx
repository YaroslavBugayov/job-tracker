import { getCurrentUser } from '@lib/auth';
import { redirect } from 'next/navigation';
import BoardContent from '@components/content/BoardContent';
import { getBoardColumns } from '@/app/actions/columns';
import { getBoardById } from '@/app/actions/boards';

interface BoardPageProps {
    readonly params: Promise<{ id: string }>;
}

export default async function BoardPage({ params }: BoardPageProps) {

    const { id } = await params;

    if (!id) {
        return redirect('/');
    }

    const user = await getCurrentUser();

    if (!user) {
        return redirect('/auth');
    }

    const board = await getBoardById(Number(id));

    if (!board) {
        return redirect('/');
    }

    const columns = await getBoardColumns(board.id);

    return <BoardContent board={board} user={user} columns={columns} />;
};
