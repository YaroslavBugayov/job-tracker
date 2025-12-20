import GoogleProvider from "next-auth/providers/google";
import NextAuth, { NextAuthOptions } from 'next-auth';
import prisma from '@/prisma/prisma';

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        })
    ],
    secret: process.env.NEXTAUTH_SECRET,
    session: {
        strategy: 'jwt' as const,
        maxAge: 30 * 24 * 60 * 60,
    },
    pages: {
        signIn: '/auth',
    },
    callbacks: {
        async signIn({ user }) {
            if (!user.email) return false;

            const existingUser = await prisma.user.findUnique({
                where: { email: user.email }
            });

            if (!existingUser) {
                await prisma.user.create({
                    data: {
                        userId: user.id,
                        email: user.email,
                        name: user.name,
                        image: user.image,
                    }
                });
            }

            return true;
        },
        async jwt({ token, user, trigger, session }) {
            if (user) {
                token.id = user.id;
                token.email = user.email;
                token.name = user.name;
                token.picture = user.image;
            }

            if (trigger === 'update' && session) {
                token.name = session.user.name;
                token.picture = session.user.image;
            }

            return token;
        },
        async session({ session, token }) {
            if (token.email) {
                const dbUser = await prisma.user.findUnique({
                    where: { email: token.email }
                });

                if (!dbUser) {
                    return null;
                }
            }

            if (session.user) {
                session.user.email = token.email;
                session.user.name = token.name;
                session.user.image = token.picture;
            }

            return session;
        },
    },
}

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
