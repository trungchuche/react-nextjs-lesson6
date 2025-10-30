'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Metadata sẽ được xử lý ở page level thay vì layout khi sử dụng 'use client'

export default function RootLayout({ children }) {
    const pathname = usePathname();
    const isLoginPage = pathname === '/login';

    return (
        <html lang="en">
            <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif' }}>
                {!isLoginPage && (
                    <header style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
                        <nav>
                            <Link href="/" style={{ marginRight: '1rem', textDecoration: 'none', color: '#333' }}>Home</Link>
                            <Link href="/about" style={{ marginRight: '1rem', textDecoration: 'none', color: '#333' }}>About</Link>
                            <Link href="/blog" style={{ marginRight: '1rem', textDecoration: 'none', color: '#333' }}>Blog</Link>
                            <Link href="/login" style={{ textDecoration: 'none', color: '#667eea' }}>Login</Link>
                            <Link href="/apiweather" style={{ textDecoration: 'none', color: '#667eea' }}>API thời tiết</Link>
                        </nav>
                    </header>
                )}
                <main style={{ padding: isLoginPage ? '0' : '1rem' }}>
                    {children}
                </main>
            </body>
        </html>
    );
}