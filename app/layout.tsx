import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import './globals.css';
import { ReactNode } from 'react';
import Header from '@components/Header';

const montserrat = Montserrat({
    variable: '--font-montserrat',
    subsets: ['cyrillic', 'latin'],
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'Job Tracker',
    description: 'Kanban board for job tracking',
};

interface RootLayoutProps {
    readonly children: ReactNode;
}

export default function RootLayout ({ children }: RootLayoutProps) {
    return (
        <html lang="en">
        <body
            className={`${montserrat.variable} antialiased`}
        >
            <Header />
            {children}
        </body>
        </html>
    );
}
