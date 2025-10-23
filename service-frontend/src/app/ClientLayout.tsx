// frontend/src/app/ClientLayout.tsx

"use client";

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useLoading } from '@/context/loading-context';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { PublicLayout } from '@/components/layout/public-layout'; // We will create this next
import { Loader2 } from 'lucide-react';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const { isLoggedIn, isLoading: isAuthLoading } = useAuth();
    const { isLoading: isGlobalLoading } = useLoading();
    const pathname = usePathname();
    const router = useRouter();

    // Route protection logic
    useEffect(() => {
        const protectedRoutes = ['/dashboard', '/profile', '/wallet', '/feedback', '/support'];
        const isProtected = protectedRoutes.some(route => pathname.startsWith(route));
        const isAuthPage = pathname === '/login' || pathname === '/signup';

        if (isAuthLoading) return;

        if (isLoggedIn && isAuthPage) {
            router.push('/dashboard');
        } else if (!isLoggedIn && isProtected) {
            router.push('/login');
        }
    }, [isLoggedIn, isAuthLoading, pathname, router]);

    if (isAuthLoading) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80">
                <Loader2 className="h-12 w-12 animate-spin" />
            </div>
        );
    }
    
    let layout;
    const isAuthPage = pathname === '/login' || pathname === '/signup';

    if (isAuthPage) {
        layout = <>{children}</>;
    } else if (isLoggedIn) {
        layout = <DashboardLayout>{children}</DashboardLayout>;
    } else {
        layout = <PublicLayout>{children}</PublicLayout>;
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