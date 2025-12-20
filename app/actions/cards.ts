'use server';

import prisma from '@/prisma/prisma';
import { treeifyError, z } from 'zod';
import { UpsertCardActionState } from '@/app/actions/cards.types';
import { revalidatePath } from 'next/cache';

const UpsertCardSchema = z.object({
    title: z.string().min(3).max(128),
    description: z.string().max(1024).optional(),
    link: z.url().or(z.literal('')).optional(),
});

export async function upsertCard(
    data: {
        columnId: number,
        cardId?: number,
    },
    _state: UpsertCardActionState,
    formData: FormData,
): Promise<UpsertCardActionState> {

    const form = {
        title: formData.get('title')?.toString() ?? '',
        description: formData.get('description')?.toString() ?? '',
        link: formData.get('link')?.toString() ?? '',
    };

    const validatedFields = UpsertCardSchema.safeParse(form);

    if (!validatedFields.success) {
        return {
            ...treeifyError(validatedFields.error),
            form,
        }
    }

    try {
        let card;

        if (data.cardId) {
            card = await prisma.card.update({
                where: {
                    id: data.cardId,
                },
                data: {
                    title: validatedFields.data.title,
                    description: validatedFields.data.description,
                    link: validatedFields.data.link,
                },
            });
        } else {
            card = await prisma.$transaction(async (tx) => {
                const { _max } = await tx.card.aggregate({
                    where: {
                        columnId: data.columnId,
                    },
                    _max: {
                        order: true,
                    },
                });

                return tx.card.create({
                    data: {
                        title: validatedFields.data.title,
                        description: validatedFields.data.description,
                        link: validatedFields.data.link,
                        columnId: data.columnId,
                        order: (_max.order ?? -1) + 1,
                    },
                });
            })
        }

        if (!card) {
            return {
                success: false,
                errors: [`Failed to ${data.cardId ? 'update' : 'create'} column`],
            };
        }

        revalidatePath(`/board/[id]`, 'page');

        return {
            success: true
        };
    } catch (error) {
        console.error(`Failed to ${data.cardId ? 'update' : 'create'} column:`, error);

        return {
            success: false,
            errors: [`Failed to ${data.cardId ? 'update' : 'create'} column`],
        };
    }
}