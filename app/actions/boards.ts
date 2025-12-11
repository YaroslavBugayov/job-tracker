'use server';

import { treeifyError, z } from 'zod';
import { redirect } from 'next/navigation';
import prisma from '@/prisma/prisma';
import { revalidatePath } from 'next/cache';

const createBoardSchema = z.object({
    name: z.string().min(3).max(128),
    description: z.string().max(512).optional(),
    userId: z.number(),
});

type CreateBoardActionState = {
    form?: {
        name: string,
        description: string;
        userId: string;
    },
    errors?: string[];
    properties?: {
        name?: {
            errors: string[];
        };
        userId?: {
            errors: string[];
        };
        description?: {
            errors: string[];
        };
    };
    success?: boolean;
}

export default async function createBoard(userId: number, state: CreateBoardActionState, formData: FormData): Promise<CreateBoardActionState> {

    const validatedFields = createBoardSchema.safeParse({
        name: formData.get('name'),
        description: formData.get('description'),
        userId: userId,
    });

    console.log(state);

    if (!validatedFields.success) {
        return treeifyError(validatedFields.error)
    }

    const board = await prisma.board.create({
        data: {
            name: validatedFields.data.name,
            description: validatedFields.data.description,
            userId: validatedFields.data.userId,
        },
    });

    if (!board) {
        return {
            errors: ['Failed to create board'],
        }
    }

    revalidatePath('/', 'page');

    return {
        success: true,
    }
}
