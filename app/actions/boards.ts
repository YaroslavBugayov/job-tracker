'use server';

import { treeifyError, z } from 'zod';
import prisma from '@/prisma/prisma';
import { revalidatePath } from 'next/cache';

const UpsertBoardSchema = z.object({
    name: z.string().min(3).max(128),
    description: z.string().max(512).optional(),
    userId: z.number(),
});

type UpsertBoardActionState = {
    form?: {
        name: string,
        description: string;
    },
    errors?: string[];
    properties?: {
        name?: {
            errors: string[];
        };
        description?: {
            errors: string[];
        };
    };
    success?: boolean;
}

export default async function createBoard(
    userId: number,
    boardId: number | undefined,
    _state: UpsertBoardActionState,
    formData: FormData
): Promise<UpsertBoardActionState> {

    const validatedFields = UpsertBoardSchema.safeParse({
        name: formData.get('name'),
        description: formData.get('description'),
    });

    if (!validatedFields.success) {
        return treeifyError(validatedFields.error)
    }

    let board;

    const requestData = {
        name: validatedFields.data.name,
        description: validatedFields.data.description,
        userId: userId,
    };

    if (boardId) {
        board = await prisma.board.update({
            data: requestData,
            where: {
                id: boardId,
            },
        })
    } else {
        board = await prisma.board.create({
            data: requestData,
        });
    }

    if (!board) {
        return {
            errors: [`Failed to ${boardId ? 'update' : 'create'} board`],
        }
    }

    revalidatePath('/', 'page');

    return {
        success: true,
    }
}
