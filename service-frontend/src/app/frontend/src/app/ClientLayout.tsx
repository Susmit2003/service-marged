// frontend/src/app/ClientLayout.tsx

"use client";

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useLoading } from '@/context/loading-context';
import { AppHeader } from '@/components/layout/app-header';
import { AppFooter } from '@/components/layout/app-footer';
// import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Loader2 } from 'lucide-react';

// A simple layout for public pages (like your landing page)
function PublicLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen">
            <AppHeader />
            <main className="flex-1">{children}</main>
            <AppFooter />
        </div>
    );
}

// This is the main component that decides which layout to show
export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const { isLoggedIn, isLoading: isAuthLoading } = useAuth();
    const { isLoading: isGlobalLoading } = useLoading();
    const pathname = usePathname(); // This hook is now safe to use
    const router = useRouter();

    // Route protection logic
    useEffect(() => {
        const protectedRoutes = ['/dashboard', '/profile', '/wallet', '/feedback', '/support'];
        const isProtected = protectedRoutes.some(route => pathname.startsWith(route));
        const isAuthPage = pathname === '/login' || pathname === '/signup';

        if (isAuthLoading) return; // Wait for the auth check to finish

        if (isLoggedIn && isAuthPage) {
            router.push('/dashboard');
        } else if (!isLoggedIn && isProtected) {
            router.push('/login');
        }
    }, [isLoggedIn, isAuthLoading, pathname, router]);

    // Show a spinner during the initial auth check
    if (isAuthLoading) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80">
                <Loader2 className="h-12 w-12 animate-spin" />
            </div>
        );
    }
    
    // Select the correct layout based on the user's status and current page
    let layout;
    const isAuthPage = pathname === '/login' || pathname === '/signup';

    if (isAuthPage) {
        layout = <>{children}</>; // No layout for login/signup pages
    } else if (isLoggedIn) {
        layout = <DashboardLayout>{children}</DashboardLayout>; // Full dashboard for logged-in users
    } else {
        layout = <PublicLayout>{children}</PublicLayout>; // Simple public layout for guests
    }

    return (
        <>
            {layout}
            {isGlobalLoading && (
                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80">
                    <Loader2 className="h-12 w-12 animate-spin" />
                </div>
            )}
        </>
    );
}