import type { Metadata } from "next";
import { GeistSans } from 'geist/font/sans';
import "./globals.css";

export const metadata: Metadata = {
    title: "NIHILIST PENGUIN",
    description: "Minimal Art Gallery Documentary",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" style={{ backgroundColor: '#050505', color: '#ffffff' }}>
            <body className={`${GeistSans.className} antialiased overflow-x-hidden bg-[#050505] text-white selection:bg-white selection:text-black`}>
                {children}
            </body>
        </html>
    );
}
