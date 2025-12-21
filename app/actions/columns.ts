'use server';

import prisma from '@/prisma/prisma';
import { revalidatePath } from 'next/cache';
import { treeifyError, z } from 'zod';
import { UpsertColumnActionState } from '@/app/actions/columns.types';

const CreateColumnSchema = z.object({
    name: z.string().min(3).max(128),
});

export async function upsertColumn(
    data: {
        boardId: number,
        columnId?: number,
    },
    _state: UpsertColumnActionState,
    formData: FormData,
): Promise<UpsertColumnActionState> {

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
        let column;

        if (data.columnId) {
            column = await prisma.column.update({
                where: {
                    id: data.columnId,
                },
                data: {
                    name: validatedFields.data.name,
                },
            });
        } else {
            column = await prisma.column.create({
                data: {
                    name: validatedFields.data.name,
                    boardId: data.boardId,
                },
            });
        }

        if (!column) {
            return {
                success: false,
                errors: [`Failed to ${data.columnId ? 'update' : 'create'} column`],
            };
        }

        revalidatePath(`/board/${data.boardId}`, 'page');

        return {
            success: true
        };
    } catch (error) {
        console.error(`Failed to ${data.columnId ? 'update' : 'create'} column:`, error);

        return {
            success: false,
            errors: [`Failed to ${data.columnId ? 'update' : 'create'} column`],
        };
    }
}

export async function getBoardColumns(boardId: number) {
    try {
        return await prisma.column.findMany({
            where: {
                boardId: boardId,
            },
            include: {
                cards: {
                    orderBy: {
                        order: 'asc',
                    },
                },
            },
            orderBy: {
                createdAt: 'asc',
            },
        });
    } catch (error) {
        console.error('Failed to get board columns:', error);

        return [];
    }
}

export async function deleteColumn(columnId: number): Promise<{ success: boolean, error?: string }> {
    try {
        await prisma.column.delete({
            where: {
                id: columnId,
            },
        });

        revalidatePath('/board/[id]', 'page');

        return { success: true };
    } catch (error) {
        console.error('Failed to delete column:', error);
        return { success: false, error: 'Failed to delete column' };
    }
}
