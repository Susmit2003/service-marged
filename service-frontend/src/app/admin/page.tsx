// import { getPendingProviders, getApprovedProviders } from "@/lib/actions/admin.actions";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Users, UserCheck } from "lucide-react";

// export default async function AdminDashboardPage() {
//     const pending = await getPendingProviders();
//     const approved = await getApprovedProviders();

//     return (
//         <div className="grid gap-4 md:grid-cols-2">
//             <Card>
//                 <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                     <CardTitle className="text-sm font-medium">Pending Provider Requests</CardTitle>
//                     <Users className="h-4 w-4 text-muted-foreground" />
//                 </CardHeader>
//                 <CardContent>
//                     <div className="text-2xl font-bold">{pending.length}</div>
//                 </CardContent>
//             </Card>
//             <Card>
//                 <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                     <CardTitle className="text-sm font-medium">Approved Providers</CardTitle>
//                     <UserCheck className="h-4 w-4 text-muted-foreground" />
//                 </CardHeader>
//                 <CardContent>
//                     <div className="text-2xl font-bold">{approved.length}</div>
//                 </CardContent>
//             </Card>
//         </div>
//     );
// }













import { getPendingProviders, getApprovedProviders } from "@/lib/actions/admin.actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCheck } from "lucide-react";

// ✅ Add this line to ensure the page always gets fresh data
export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
    const pending = await getPendingProviders();
    const approved = await getApprovedProviders();

    return (
        <div className="grid gap-4 md:grid-cols-2">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Provider Requests</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{pending.length}</div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Approved Providers</CardTitle>
                    <UserCheck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{approved.length}</div>
                </CardContent>
            </Card>
        </div>
    );
}