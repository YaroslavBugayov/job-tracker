'use server';

import { treeifyError, z } from 'zod';
import prisma from '@/prisma/prisma';
import { revalidatePath } from 'next/cache';
import { UpsertBoardActionState } from '@/app/actions/boards.types';

const UpsertBoardSchema = z.object({
    name: z.string().min(3).max(128),
    description: z.string().max(512).optional(),
});

export default async function createBoard(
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
    }
}
