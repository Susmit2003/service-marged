// frontend/src/components/layout/app-header.tsx

"use client";

import Link from 'next/link';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { NotificationsPopover } from './notifications-popover';
import { UserNav } from './user-nav';
import { ThemeToggle } from '@/components/custom/theme-toggle';
import { useAuth } from '@/context/auth-context';
import { AppLogo } from '../icons/app-logo';
import { Button } from '../ui/button';

export function AppHeader() {
  const { isLoggedIn } = useAuth();

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-4">
      {isLoggedIn ? (
        <>
          <SidebarTrigger className="md:hidden" />
          <div className="hidden md:block font-headline text-xl">SarviQ</div>
        </>
      ) : (
        <Link href="/" className="flex items-center gap-2 font-headline text-xl">
          <AppLogo className="h-8 w-8 text-primary" />
          <span>SarviQ</span>
        </Link>
      )}
      
      <div className="flex items-center gap-2">
        {isLoggedIn ? (
          <>
            <NotificationsPopover />
            <UserNav />
          </>
        ) : (
          <div className="flex items-center gap-2">
            <Button variant="outline" asChild>
                <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
                <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        )}
        <ThemeToggle />
      </div>
    </header>
  );
}