'use server';

import { treeifyError, z } from 'zod';
import prisma from '@/prisma/prisma';
import { revalidatePath } from 'next/cache';
import { UpsertBoardActionState } from '@/app/actions/boards.types';

const UpsertBoardSchema = z.object({
    name: z.string().min(3).max(128),
    description: z.string().max(512).optional(),
});

export async function upsertBoard(
    data: {
        userId: number,
        boardId: number | undefined,
    },
    _state: UpsertBoardActionState,
    formData: FormData
): Promise<UpsertBoardActionState> {

    const form = {
        name: formData.get('name')?.toString() ?? '',
        description: formData.get('description')?.toString() ?? '',
    };

    const validatedFields = UpsertBoardSchema.safeParse(form);

    if (!validatedFields.success) {
        return {
            ...treeifyError(validatedFields.error),
            form,
        }
    }

    let board;

    const requestData = {
        name: validatedFields.data.name,
        description: validatedFields.data.description,
        userId: data.userId,
    };

    if (data.boardId) {
        board = await prisma.board.update({
            data: requestData,
            where: {
                id: data.boardId,
            },
        })
    } else {
        board = await prisma.board.create({
            data: requestData,
        });
    }

    if (!board) {
        return {
            errors: [`Failed to ${data.boardId ? 'update' : 'create'} board`],
        }
    }

    revalidatePath('/', 'page');

    return {
        success: true,
    };
}

export async function getBoardById(boardId: number) {
    try {
        return await prisma.board.findUnique({
            where: {
                id: boardId,
            },
        })
    } catch (error) {
        console.error('Failed to get board:', error);
        return null;
    }
}

export async function getBoards(userId: number) {
    try {
        return prisma.board.findMany({
            where: {
                userId: userId,
            },
            orderBy: {
                updatedAt: 'desc',
            },
        });
    } catch (error) {
        console.error('Failed to get boards:', error);
        return null;
    }
}

export async function deleteBoard(boardId: number): Promise<{ success: boolean, error?: string }> {
    try {
        await prisma.board.delete({
            where: {
                id: boardId,
            },
        });

        revalidatePath('/', 'page');

        return { success: true };
    } catch (error) {
        console.error('Failed to delete board:', error);
        return { success: false, error: 'Failed to delete board' };
    }
}
