'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Database, Settings, HelpCircle } from 'lucide-react';

export default function Sidebar() {
    const pathname = usePathname();

    const links = [
        { name: 'Projects', href: '/projects', icon: LayoutDashboard },
        { name: 'Data Pipeline', href: '/pipeline', icon: Database },
        { name: 'Settings', href: '/settings', icon: Settings },
    ];

    return (
        <aside style={{
            width: '260px',
            backgroundColor: 'var(--sidebar-bg)',
            borderRight: '1px solid var(--sidebar-border)',
            display: 'flex',
            flexDirection: 'column',
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0
        }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--sidebar-border)' }}>
                <h1 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: 'var(--primary)' }}>
                    TraceData AI
                </h1>
                <p style={{ fontSize: '0.875rem', color: '#64748b', margin: '0.25rem 0 0 0' }}>
                    Training Data Hub
                </p>
            </div>

            <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {links.map((link) => {
                    const isActive = pathname.startsWith(link.href) && (link.href !== '/' || pathname === '/');
                    return (
                        <Link
                            key={link.name}
                            href={link.href}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.75rem 1rem',
                                borderRadius: 'var(--radius-md)',
                                backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                                color: isActive ? 'var(--primary-foreground)' : 'inherit',
                                textDecoration: 'none',
                                fontWeight: isActive ? 600 : 500,
                                transition: 'all 0.2s ease',
                            }}
                        >
                            <link.icon size={20} />
                            {link.name}
                        </Link>
                    );
                })}
            </nav>

            <div style={{ padding: '1.5rem', borderTop: '1px solid var(--sidebar-border)' }}>
                <button style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'transparent',
                    border: 'none',
                    color: '#64748b',
                    cursor: 'pointer',
                    padding: 0,
                    fontFamily: 'inherit',
                    fontSize: '0.875rem'
                }}>
                    <HelpCircle size={18} />
                    Documentation & Help
                </button>
            </div>
        </aside>
    );
}
