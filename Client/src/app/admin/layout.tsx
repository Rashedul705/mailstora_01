'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import './admin.css';

// The API now requires the admin login cookie for every private call. Older admin screens
// fetch with `credentials: 'omit'` or no option, so make every admin request to the API send it.
const ADMIN_API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';
if (typeof window !== 'undefined' && !(window as unknown as { __adminFetch?: boolean }).__adminFetch) {
    const original = window.fetch.bind(window);
    window.fetch = (input: RequestInfo | URL, init: RequestInit = {}) => {
        const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (url.startsWith(ADMIN_API)) init = { ...init, credentials: 'include' };
        return original(input, init);
    };
    (window as unknown as { __adminFetch?: boolean }).__adminFetch = true;
}

type NavItem = { href: string; label: string; badge?: number };
type NavGroup = { title: string; items: NavItem[] };

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isLoading, setIsLoading] = useState(true);
    const [stats, setStats] = useState<{ quotes?: { new?: number }; schedules?: { pendingVerification?: number } } | null>(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const router = useRouter();
    // next.config uses trailingSlash, so the path may be "/admin/login/": strip it before comparing
    const pathname = (usePathname() || '').replace(/\/+$/, '') || '/';

    useEffect(() => {
        const verifyAuth = async () => {
            try {
            const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';
                const res = await fetch(`${API_BASE}/api/auth/verify`, {
                    credentials: 'include'
                });

                if (res.ok) {
                    setIsLoading(false);
                    fetchStats();
                } else {
                    localStorage.removeItem('adminAuth');
                    if (pathname !== '/admin/login') {
                        router.push('/admin/login');
                    } else {
                        setIsLoading(false);
                    }
                }
            } catch (err) {
                if (pathname !== '/admin/login') {
                    router.push('/admin/login');
                } else {
                    setIsLoading(false);
                }
            }
        };

        const fetchStats = async () => {
            try {
                const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';
                const res = await fetch(`${API_BASE}/api/dashboard`, { credentials: 'include' });
                if (res.ok) {
                    const data = await res.json();
                    setStats(data);
                }
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            }
        };

        verifyAuth();
    }, [pathname, router]);

    useEffect(() => { setMenuOpen(false); }, [pathname]);

    const handleLogout = async () => {
        try {
            const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';
            await fetch(`${API_BASE}/api/auth/logout`, { method: 'POST', credentials: 'include' });
        } catch (e) { }
        localStorage.removeItem('adminAuth');
        router.push('/admin/login');
    };

    // Hide site-only widgets (WhatsApp button) inside the admin
    useEffect(() => {
        document.body.classList.add('is-admin');
        return () => document.body.classList.remove('is-admin');
    }, []);

    if (isLoading) {
        return <div className="admin-loading">Loading admin…</div>;
    }

    if (pathname === '/admin/login') {
        return <>{children}</>;
    }

    const groups: NavGroup[] = [
        { title: 'Overview', items: [
            { href: '/admin/dashboard', label: 'Dashboard' },
        ]},
        { title: 'Inbox', items: [
            { href: '/admin/inquiries', label: 'Inquiries' },
            { href: '/admin/quotes', label: 'Quotes', badge: stats?.quotes?.new },
            { href: '/admin/schedules', label: 'Schedules', badge: stats?.schedules?.pendingVerification },
            { href: '/admin/orders', label: 'Orders' },
            { href: '/admin/customers', label: 'Customers' },
        ]},
        { title: 'Portfolio', items: [
            { href: '/admin/portfolio', label: 'All items' },
            { href: '/admin/portfolio/new', label: 'Add item' },
            { href: '/admin/case-studies', label: 'Case studies' },
            { href: '/admin/case-studies/new', label: 'Add case study' },
        ]},
        { title: 'Content', items: [
            { href: '/admin/blog', label: 'Blog posts' },
            { href: '/admin/blog/new', label: 'New post' },
            { href: '/admin/content', label: 'Website content' },
            { href: '/admin/pages-editor', label: 'Page editor' },
            { href: '/admin/services', label: 'Services' },
            { href: '/admin/faq', label: 'FAQ' },
            { href: '/admin/testimonials', label: 'Testimonials' },
            { href: '/admin/trust-logos', label: 'Trust logos' },
            { href: '/admin/partners', label: 'Partners' },
            { href: '/admin/pricing', label: 'Pricing' },
            { href: '/admin/file-manager', label: 'File manager' },
        ]},
        { title: 'SEO', items: [
            { href: '/admin/seo', label: 'SEO dashboard' },
            { href: '/admin/seo/pages', label: 'Pages & posts SEO' },
            { href: '/admin/seo/general', label: 'General & schema' },
            { href: '/admin/seo/redirects', label: 'Redirections' },
            { href: '/admin/seo/404', label: '404 monitor' },
            { href: '/admin/seo/bulk', label: 'Bulk SEO editor' },
            { href: '/admin/seo/keywords', label: 'Keyword manager' },
            { href: '/admin/seo/link-map', label: 'Link map' },
            { href: '/admin/seo/links', label: 'Broken links' },
            { href: '/admin/seo/webmaster', label: 'Webmaster tools' },
        ]},
        { title: 'Settings', items: [
            { href: '/admin/settings/site', label: 'Site settings' },
            { href: '/admin/settings/users', label: 'Users & activity' },
            { href: '/admin/settings/password', label: 'Change password' },
        ]},
    ];

    const isActive = (href: string) => {
        if (href === '/admin/seo' || href === '/admin/portfolio' || href === '/admin/blog' || href === '/admin/case-studies' || href === '/admin/dashboard') {
            return pathname === href;
        }
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    return (
        <div className={`admin-layout${menuOpen ? ' is-menu-open' : ''}`}>
            <button type="button" className="admin-menu-toggle" aria-expanded={menuOpen} aria-controls="admin-sidebar" onClick={() => setMenuOpen((v) => !v)}>
                {menuOpen ? 'Close menu' : 'Menu'}
            </button>
            {menuOpen && <button type="button" className="admin-menu-backdrop" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}

            <aside id="admin-sidebar" className="admin-sidebar">
                <div className="sidebar-header">
                    <Link href="/admin/dashboard">
                        <img src="/images/brand/mailstora-logo-2026.png" alt="MailStora Admin" />
                    </Link>
                    <p className="sidebar-kicker">Admin</p>
                </div>

                <nav className="sidebar-nav" aria-label="Admin">
                    {groups.map((group) => (
                        <div key={group.title} className="sidebar-group">
                            <div className="sidebar-section">{group.title}</div>
                            {group.items.map((item) => (
                                <Link key={item.href} href={item.href} className={`sidebar-link ${isActive(item.href) ? 'active' : ''}`}>
                                    <span>{item.label}</span>
                                    {!!item.badge && item.badge > 0 && <span className="sidebar-badge">{item.badge}</span>}
                                </Link>
                            ))}
                        </div>
                    ))}
                    <Link href="/" target="_blank" className="sidebar-link sidebar-link--store"><span>View website ↗</span></Link>
                </nav>

                <div className="sidebar-footer">
                    <button onClick={handleLogout} className="sidebar-link sidebar-logout" type="button">
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            <main className="admin-main">
                <div className="admin-topbar">
                    <p>MailStora admin</p>
                    <Link href="/" target="_blank">Open site</Link>
                </div>
                {children}
            </main>
        </div>
    );
}
