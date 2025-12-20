'use server';

import prisma from '@/prisma/prisma';
import { revalidatePath } from 'next/cache';
import { treeifyError, z } from 'zod';
import { CreateColumnActionState } from '@/app/actions/columns.types';

const CreateColumnSchema = z.object({
    name: z.string().min(3).max(128),
});

export async function createColumn(
    data: {
        boardId: number,
    },
    _state: CreateColumnActionState,
    formData: FormData,
): Promise<CreateColumnActionState> {

    const form = {
        name: formData.get('name')?.toString() ?? '',
    };

    const validatedFields = CreateColumnSchema.safeParse(form);

    if (!validatedFields.success) {
        return {
            ...treeifyError(validatedFields.error),
            form,
        }
    }

    try {
        const column = await prisma.column.create({
            data: {
                name: validatedFields.data.name,
                boardId: data.boardId,
            },
        })

        if (!column) {
            return {
                success: false,
                errors: ['Failed to create column'],
            };
        }

        revalidatePath(`/board/${data.boardId}`, 'page');

        return {
            success: true
        };
    } catch (error) {
        console.error('Failed to create column:', error);

        return {
            success: false,
            errors: ['Failed to create column'],
        };
    }
}

export async function getBoardColumns(boardId: number) {
    try {
        return await prisma.column.findMany({
            where: {
                boardId: boardId,
            },
        });
    } catch (error) {
        console.error('Failed to get board columns:', error);

        return [];
    }
}
