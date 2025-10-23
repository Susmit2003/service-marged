// // "use client";

// // import React, { useEffect } from 'react';
// // import Link from 'next/link';
// // import { usePathname, useRouter } from 'next/navigation';
// // import { LayoutDashboard, Loader2, LayoutGrid, ClipboardList, SlidersHorizontal, CalendarCheck, User, Wallet, Bug, Lightbulb } from 'lucide-react';
// // import './globals.css';
// // import { ThemeProvider } from '@/components/theme-provider';
// // import { Toaster } from '@/components/ui/toaster';
// // import { AuthProvider, useAuth } from '@/context/auth-context';
// // import { AppLogo } from '@/components/icons/app-logo';
// // import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
// // import { ThemeToggle } from '@/components/custom/theme-toggle';
// // import { UserNav } from '@/components/layout/user-nav';
// // import { MobileFooter } from '@/components/layout/mobile-footer';
// // import { NotificationsPopover } from '@/components/layout/notifications-popover';
// // import { AppFooter } from '@/components/layout/app-footer';
// // import { LoadingProvider, useLoading } from '@/context/loading-context';

// // // Main application layout for LOGGED-IN users
// // function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
// //   const pathname = usePathname();

// //   const mainNavItems = [
// //     { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
// //     { href: "/all-services", icon: LayoutGrid, label: "Browse Services" },
// //     { href: "/dashboard/my-bookings", icon: ClipboardList, label: "My Bookings" },
// //     { href: "/dashboard/my-services", icon: SlidersHorizontal, label: "My Services" },
// //     { href: "/dashboard/provider-schedule", icon: CalendarCheck, label: "Provider Schedule" },
// //   ];

// //   const footerNavItems = [
// //     { href: "/profile", icon: User, label: "Profile" },
// //     { href: "/wallet", icon: Wallet, label: "My Wallet" },
// //     { href: "/feedback", icon: Lightbulb, label: "Feedback" },
// //     { href: "/support", icon: Bug, label: "Report a Bug" },
// //   ];

// //   return (
// //     <SidebarProvider>
// //       <Sidebar className="border-r hidden md:flex">
// //         <SidebarHeader>
// //           <Link href="/" className="flex items-center gap-2 font-headline text-xl p-4">
// //             <AppLogo className="h-8 w-8 text-primary" />
// //             <span>SarviQ</span>
// //           </Link>
// //         </SidebarHeader>
// //         <SidebarContent>
// //           <SidebarMenu>
// //             {mainNavItems.map((item) => (
// //               <SidebarMenuItem key={item.label}>
// //                 <Link href={item.href}>
// //                   <SidebarMenuButton className="w-full justify-start" isActive={pathname === item.href}>
// //                     <item.icon className="h-5 w-5" />
// //                     <span>{item.label}</span>
// //                   </SidebarMenuButton>
// //                 </Link>
// //               </SidebarMenuItem>
// //             ))}
// //           </SidebarMenu>
// //         </SidebarContent>
// //         <SidebarFooter className="p-4 border-t">
// //           <SidebarMenu>
// //             {footerNavItems.map((item) => (
// //               <SidebarMenuItem key={item.label}>
// //                 <Link href={item.href}>
// //                   <SidebarMenuButton className="w-full justify-start">
// //                     <item.icon className="h-5 w-5" /><span>{item.label}</span>
// //                   </SidebarMenuButton>
// //                 </Link>
// //               </SidebarMenuItem>
// //             ))}
// //           </SidebarMenu>
// //         </SidebarFooter>
// //       </Sidebar>
// //       <SidebarInset className="flex flex-col flex-1 min-h-screen">
// //         <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-4">
// //           <SidebarTrigger className="md:hidden" />
// //           <div className="hidden md:block font-headline text-xl">SarviQ</div>
// //           <div className="flex items-center gap-2">
// //             <NotificationsPopover />
// //             <UserNav />
// //             <ThemeToggle />
// //           </div>
// //         </header>
// //         <main className="flex-1 p-4 overflow-y-auto">
// //           {children}
// //         </main>
// //         <AppFooter />
// //         <MobileFooter navItems={mainNavItems} />
// //       </SidebarInset>
// //     </SidebarProvider>
// //   );
// // }

// // // Gatekeeper component
// // function RootLayoutContent({ children }: Readonly<{ children: React.ReactNode }>) {
// //   const { isLoggedIn, isLoading } = useAuth();
// //   const { isLoading: globalLoading } = useLoading(); // Use global loader
// //   const pathname = usePathname();
// //   const router = useRouter();

// //   // Define protected routes
// //   const protectedRoutes = [
// //     '/dashboard',
// //     '/dashboard/my-bookings',
// //     '/dashboard/my-services',
// //     '/dashboard/provider-schedule',
// //     '/profile',
// //     '/wallet',
// //     '/feedback',
// //     '/support',
// //   ];
// //   useEffect(() => {
// //     // Do not redirect while loading auth state
// //     if (isLoading) return;
// //     const isAuthPage = pathname === '/login' || pathname === '/signup';
// //     const isProtected = protectedRoutes.some(route => pathname.startsWith(route));
// //     // Only redirect from /login if no redirect param is present
// //     const hasRedirectParam = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('redirect');
// //     if (isLoggedIn && isAuthPage && !hasRedirectParam) {
// //       router.push('/dashboard');
// //     } else if (!isLoggedIn && isProtected) {
// //       // Only redirect if not loading
// //       if (!isLoading) {
// //         router.push('/login');
// //       }
// //     }
// //   }, [isLoggedIn, isLoading, pathname, router]);

// //   const isAuthPage = pathname === '/login' || pathname === '/signup';

// //   return (
// //     <>
// //       {/* Only wrap with AppLayout if logged in and not on auth pages */}
// //       {/* {isLoggedIn && !isAuthPage ? (
// //         <AppLayout>{children}</AppLayout>
// //       ) : (
// //         children
// //       )} */}

// //       {/* Always wrap with AppLayout */}
// //       <AppLayout>{children}</AppLayout>
// //       {/* Show global loader if any API call is loading */}
// //       {globalLoading && (
// //         <div className="fixed inset-0 flex items-center justify-center bg-background/80 z-50">
// //           <Loader2 className="h-12 w-12 animate-spin" />
// //         </div>
// //       )}
// //       {/* Optionally, keep the auth loading spinner for initial auth state */}
// //       {isLoading && (
// //         <div className="fixed inset-0 flex items-center justify-center bg-background/80 z-50">
// //           <Loader2 className="h-12 w-12 animate-spin" />
// //         </div>
// //       )}
// //     </>
// //   );
// // }

// // export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
// //   return (
// //     <html lang="en" suppressHydrationWarning>
// //       <head>
// //         <link rel="manifest" href="/manifest.json" />
// //         <meta name="theme-color" content="#2563eb" />
// //       </head>
// //       <body className="font-sans antialiased min-h-screen flex flex-col">
// //         <LoadingProvider>
// //           <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
// //             <AuthProvider>
// //               <RootLayoutContent>{children}</RootLayoutContent>
// //             </AuthProvider>
// //             <Toaster />
// //           </ThemeProvider>
// //         </LoadingProvider>
// //       </body>
// //     </html>
// //   );
// // }









// // frontend/src/app/layout.tsx

// "use client";

// import React, { useEffect } from 'react';
// import Link from 'next/link';
// import { usePathname, useRouter } from 'next/navigation';
// import { LayoutDashboard, Loader2, LayoutGrid, ClipboardList, SlidersHorizontal, CalendarCheck, User, Wallet, Bug, Lightbulb } from 'lucide-react';
// import './globals.css';
// import { ThemeProvider } from '@/components/theme-provider';
// import { Toaster } from '@/components/ui/toaster';
// import { AuthProvider, useAuth } from '@/context/auth-context';
// import { AppLogo } from '@/components/icons/app-logo';
// import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset } from '@/components/ui/sidebar';
// import { AppFooter } from '@/components/layout/app-footer';
// import { LoadingProvider, useLoading } from '@/context/loading-context';
// import { AppHeader } from '@/components/layout/app-header';
// import { MobileFooter } from '@/components/layout/mobile-footer';

// // ------------------- LAYOUT FOR LOGGED-IN USERS (Navbar + Sidebar) -------------------
// function DashboardLayout({ children }: { children: React.ReactNode }) {
//   const pathname = usePathname();

//   const mainNavItems = [
//     { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
//     { href: "/all-services", icon: LayoutGrid, label: "Browse Services" },
//     { href: "/dashboard/my-bookings", icon: ClipboardList, label: "My Bookings" },
//     { href: "/dashboard/my-services", icon: SlidersHorizontal, label: "My Services" },
//     { href: "/dashboard/provider-schedule", icon: CalendarCheck, label: "Provider Schedule" },
//   ];

//   const footerNavItems = [
//     { href: "/profile", icon: User, label: "Profile" },
//     { href: "/wallet", icon: Wallet, label: "My Wallet" },
//     { href: "/feedback", icon: Lightbulb, label: "Feedback" },
//     { href: "/support", icon: Bug, label: "Report a Bug" },
//   ];

//   return (
//     <SidebarProvider>
//       <Sidebar className="border-r hidden md:flex">
//         <SidebarHeader>
//           <Link href="/" className="flex items-center gap-2 font-headline text-xl p-4">
//             <AppLogo className="h-8 w-8 text-primary" />
//             <span>SarviQ</span>
//           </Link>
//         </SidebarHeader>
//         <SidebarContent>
//           <SidebarMenu>
//             {mainNavItems.map((item) => (
//               <SidebarMenuItem key={item.label}>
//                 <Link href={item.href}>
//                   <SidebarMenuButton className="w-full justify-start" isActive={pathname === item.href}>
//                     <item.icon className="h-5 w-5" />
//                     <span>{item.label}</span>
//                   </SidebarMenuButton>
//                 </Link>
//               </SidebarMenuItem>
//             ))}
//           </SidebarMenu>
//         </SidebarContent>
//         <SidebarFooter className="p-4 border-t">
//           <SidebarMenu>
//             {footerNavItems.map((item) => (
//               <SidebarMenuItem key={item.label}>
//                 <Link href={item.href}>
//                   <SidebarMenuButton className="w-full justify-start">
//                     <item.icon className="h-5 w-5" /><span>{item.label}</span>
//                   </SidebarMenuButton>
//                 </Link>
//               </SidebarMenuItem>
//             ))}
//           </SidebarMenu>
//         </SidebarFooter>
//       </Sidebar>
//       <SidebarInset className="flex flex-col flex-1 min-h-screen">
//         <AppHeader />
//         <main className="flex-1 p-4 overflow-y-auto">
//           {children}
//         </main>
//         <AppFooter />
//         <MobileFooter navItems={mainNavItems} />
//       </SidebarInset>
//     </SidebarProvider>
//   );
// }

// // ------------------- LAYOUT FOR PUBLIC PAGES (Navbar Only) -------------------
// function PublicLayout({ children }: { children: React.ReactNode }) {
//     return (
//         <div className="flex flex-col min-h-screen">
//             <AppHeader />
//             <main className="flex-1">
//                 {children}
//             </main>
//             <AppFooter />
//         </div>
//     );
// }

// // ------------------- GATEKEEPER COMPONENT (Decides which layout to use) -------------------
// function RootLayoutContent({ children }: Readonly<{ children: React.ReactNode }>) {
//   const { isLoggedIn, isLoading } = useAuth();
//   const { isLoading: globalLoading } = useLoading();
//   const pathname = usePathname();
//   const router = useRouter();

//   const protectedRoutes = ['/dashboard', '/profile', '/wallet', '/feedback', '/support'];

//   useEffect(() => {
//     if (isLoading) return;
//     const isAuthPage = pathname === '/login' || pathname === '/signup';
//     const isProtected = protectedRoutes.some(route => pathname.startsWith(route));

//     if (isLoggedIn && isAuthPage) {
//       router.push('/dashboard');
//     } else if (!isLoggedIn && isProtected) {
//       router.push('/login');
//     }
//   }, [isLoggedIn, isLoading, pathname, router]);

//   const isAuthPage = pathname === '/login' || pathname === '/signup';

//   // Show a loading spinner during initial auth check
//   if (isLoading) {
//     return (
//       <div className="fixed inset-0 flex items-center justify-center bg-background/80 z-50">
//         <Loader2 className="h-12 w-12 animate-spin" />
//       </div>
//     );
//   }

//   // Render the correct layout based on authentication status
//   let content;
//   if (isAuthPage) {
//     // No layout for login/signup pages
//     content = <>{children}</>;
//   } else if (isLoggedIn) {
//     // Logged-in users get the full dashboard layout
//     content = <DashboardLayout>{children}</DashboardLayout>;
//   } else {
//     // Logged-out users get the public layout with only a navbar
//     content = <PublicLayout>{children}</PublicLayout>;
//   }
  
//   return (
//     <>
//       {content}
//       {/* Global loader for API calls */}
//       {globalLoading && !isLoading && (
//         <div className="fixed inset-0 flex items-center justify-center bg-background/80 z-50">
//           <Loader2 className="h-12 w-12 animate-spin" />
//         </div>
//       )}
//     </>
//   );
// }


// // ------------------- ROOT LAYOUT (Providers) -------------------
// export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head>
//         <link rel="manifest" href="/manifest.json" />
//         <meta name="theme-color" content="#2563eb" />
//       </head>
//       <body className="font-sans antialiased min-h-screen flex flex-col">
//         <LoadingProvider>
//           <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
//             <AuthProvider>
//               <RootLayoutContent>{children}</RootLayoutContent>
//             </AuthProvider>
//             <Toaster />
//           </ThemeProvider>
//         </LoadingProvider>
//       </body>
//     </html>
//   );
// }




// frontend/src/app/layout.tsx

// ✅ NO "use client" HERE. This is a Server Component.

import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/context/auth-context';
import { LoadingProvider } from '@/context/loading-context';
import ClientLayout from './ClientLayout'; // Import our new client boundary

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <LoadingProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            <AuthProvider>
              {/* All client logic is now safely inside the ClientLayout */}
              <ClientLayout>{children}</ClientLayout>
            </AuthProvider>
            <Toaster />
          </ThemeProvider>
        </LoadingProvider>
      </body>
    </html>
  );
}