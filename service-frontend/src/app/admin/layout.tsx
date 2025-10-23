import { redirect } from 'next/navigation';
import { getUserProfile } from '@/lib/actions/user.actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Fetch the current user on the server
    const user = await getUserProfile();

    // If there is no user or the user is not an admin, redirect them
    if (!user || user.role !== 'admin') {
        redirect('/dashboard');
    }

    // If the user is an admin, render the admin layout
    return (
        <div className="container mx-auto p-4 space-y-8">
            <header>
                <h1 className="font-headline text-4xl font-bold">Admin Dashboard</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Manage provider requests and existing users.
                </p>
            </header>
            <nav className="flex gap-4 border-b pb-2">
                <Link href="/admin/provider-requests" className="hover:text-primary">Provider Requests</Link>
                <Link href="/admin/manage-users" className="hover:text-primary">Manage Users</Link>
            </nav>
            <main>{children}</main>
        </div>
    );
}