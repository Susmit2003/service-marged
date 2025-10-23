// // frontend/src/components/layout/dashboard-layout.tsx

// "use client";

// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset } from '@/components/ui/sidebar';
// import { AppHeader } from '@/components/layout/app-header';
// import { AppFooter } from '@/components/layout/app-footer';
// import { MobileFooter } from '@/components/layout/mobile-footer';
// import { AppLogo } from '../icons/app-logo';
// import { LayoutDashboard, LayoutGrid, ClipboardList, SlidersHorizontal, CalendarCheck, User, Wallet, Bug, Lightbulb } from 'lucide-react';

// export function DashboardLayout({ children }: { children: React.ReactNode }) {
//     const pathname = usePathname();

//     const mainNavItems = [
//       { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
//       { href: "/all-services", icon: LayoutGrid, label: "Browse Services" },
//       { href: "/dashboard/my-bookings", icon: ClipboardList, label: "My Bookings" },
//       { href: "/dashboard/my-services", icon: SlidersHorizontal, label: "My Services" },
//       { href: "/dashboard/provider-schedule", icon: CalendarCheck, label: "Provider Schedule" },
//     ];
  
//     const footerNavItems = [
//       { href: "/profile", icon: User, label: "Profile" },
//       { href: "/wallet", icon: Wallet, label: "My Wallet" },
//       { href: "/feedback", icon: Lightbulb, label: "Feedback" },
//       { href: "/support", icon: Bug, label: "Report a Bug" },
//     ];

//     return (
//         <SidebarProvider>
//             <Sidebar className="border-r hidden md:flex">
//                 <SidebarHeader>
//                     <Link href="/" className="flex items-center gap-2 p-4 font-headline text-xl">
//                         <AppLogo className="h-8 w-8 text-primary" />
//                         <span>SarviQ</span>
//                     </Link>
//                 </SidebarHeader>
//                 <SidebarContent>
//                     <SidebarMenu>
//                         {mainNavItems.map((item) => (
//                             <SidebarMenuItem key={item.label}>
//                                 <Link href={item.href}>
//                                     <SidebarMenuButton className="w-full justify-start" isActive={pathname === item.href}>
//                                         <item.icon className="h-5 w-5" />
//                                         <span>{item.label}</span>
//                                     </SidebarMenuButton>
//                                 </Link>
//                             </SidebarMenuItem>
//                         ))}
//                     </SidebarMenu>
//                 </SidebarContent>
//                 <SidebarFooter className="border-t p-4">
//                     <SidebarMenu>
//                        {footerNavItems.map((item) => (
//                             <SidebarMenuItem key={item.label}>
//                                 <Link href={item.href}>
//                                     <SidebarMenuButton className="w-full justify-start">
//                                         <item.icon className="h-5 w-5" /><span>{item.label}</span>
//                                     </SidebarMenuButton>
//                                 </Link>
//                             </SidebarMenuItem>
//                         ))}

//                         {currentUser?.role === 'admin' && (
//                            <SidebarMenuItem>
//                                <Link href="/admin">
//                                    <SidebarMenuButton className="w-full justify-start text-primary">
//                                        <Shield className="h-5 w-5" />
//                                        <span>Admin Dashboard</span>
//                                    </SidebarMenuButton>
//                                </Link>
//                            </SidebarMenuItem>
//                        )}
//                     </SidebarMenu>
//                 </SidebarFooter>
//             </Sidebar>
//             <SidebarInset className="flex min-h-screen flex-1 flex-col">
//                 <AppHeader />
//                 <main className="flex-1 overflow-y-auto p-4">{children}</main>
//                 <AppFooter />
//                 <MobileFooter navItems={mainNavItems} />
//             </SidebarInset>
//         </SidebarProvider>
//     );
// }




"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset } from '@/components/ui/sidebar';
import { AppHeader } from '@/components/layout/app-header';
import { AppFooter } from '@/components/layout/app-footer';
import { MobileFooter } from '@/components/layout/mobile-footer';
import { AppLogo } from '../icons/app-logo';
import { LayoutDashboard, LayoutGrid, ClipboardList, SlidersHorizontal, CalendarCheck, User, Wallet, Bug, Lightbulb, Shield } from 'lucide-react';
import { useAuth } from '@/context/auth-context'; // 🚀 1. Import the useAuth hook

export function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { currentUser } = useAuth(); // 🚀 2. Call the hook to get the current user

    const mainNavItems = [
      { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
      { href: "/all-services", icon: LayoutGrid, label: "Browse Services" },
      { href: "/dashboard/my-bookings", icon: ClipboardList, label: "My Bookings" },
      { href: "/dashboard/my-services", icon: SlidersHorizontal, label: "My Services" },
      { href: "/dashboard/provider-schedule", icon: CalendarCheck, label: "Provider Schedule" },
    ];
 
    const footerNavItems = [
      { href: "/profile", icon: User, label: "Profile" },
      { href: "/wallet", icon: Wallet, label: "My Wallet" },
      { href: "/feedback", icon: Lightbulb, label: "Feedback" },
      { href: "/support", icon: Bug, label: "Report a Bug" },
    ];

    return (
        <SidebarProvider>
            <Sidebar className="border-r hidden md:flex">
                <SidebarHeader>
                    <Link href="/" className="flex items-center gap-2 p-4 font-headline text-xl">
                        <AppLogo className="h-8 w-8 text-primary" />
                        <span>SarviQ</span>
                    </Link>
                </SidebarHeader>
                <SidebarContent>
                    <SidebarMenu>
                        {mainNavItems.map((item) => (
                            <SidebarMenuItem key={item.label}>
                                <Link href={item.href}>
                                    <SidebarMenuButton className="w-full justify-start" isActive={pathname === item.href}>
                                        <item.icon className="h-5 w-5" />
                                        <span>{item.label}</span>
                                    </SidebarMenuButton>
                                </Link>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarContent>
                <SidebarFooter className="border-t p-4">
                    <SidebarMenu>
                       {footerNavItems.map((item) => (
                            <SidebarMenuItem key={item.label}>
                                <Link href={item.href}>
                                    <SidebarMenuButton className="w-full justify-start">
                                        <item.icon className="h-5 w-5" /><span>{item.label}</span>
                                    </SidebarMenuButton>
                                </Link>
                            </SidebarMenuItem>
                        ))}

                        {/* 🚀 3. This conditional check will now work correctly */}
                        {currentUser?.role === 'admin' && (
                           <SidebarMenuItem>
                               <Link href="/admin">
                                   <SidebarMenuButton className="w-full justify-start text-primary">
                                       <Shield className="h-5 w-5" />
                                       <span>Admin Dashboard</span>
                                   </SidebarMenuButton>
                               </Link>
                           </SidebarMenuItem>
                        )}
                    </SidebarMenu>
                </SidebarFooter>
            </Sidebar>
            <SidebarInset className="flex min-h-screen flex-1 flex-col">
                <AppHeader />
                <main className="flex-1 overflow-y-auto p-4">{children}</main>
                <AppFooter />
                <MobileFooter navItems={mainNavItems} />
            </SidebarInset>
        </SidebarProvider>
    );
}