import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Todo App',
    description: 'A modern todo application built with Next.js, React, and TypeScript',
    icons: {
        icon: "https://fav.farm/👨🏽‍💻"
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    );
}
