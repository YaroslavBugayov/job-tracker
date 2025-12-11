import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';
import prisma from '@/prisma/prisma';

export const auth = () => getServerSession(authOptions);

export const requireAuth = async () => {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
        redirect('/auth');
    }
    return session;
}

export const getCurrentUser = async () => {
    const session = await auth();
    if (!session?.user?.email) return null;

    return prisma.user.findUnique({
        where: {
            email: session.user.email
        }
    });
};

export { signIn, signOut } from 'next-auth/react'
