// import { getPendingProviders } from "@/lib/actions/admin.actions";
// import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
// import { UserRequestCard } from "@/components/admin/user-request-card"; // We will create this component

// export default async function ProviderRequestsPage() {
//     const pendingProviders = await getPendingProviders();

//     return (
//         <div>
//             <h2 className="text-2xl font-bold mb-4">Pending Provider Requests</h2>
//             {pendingProviders.length === 0 ? (
//                 <p>There are no pending requests.</p>
//             ) : (
//                 <div className="space-y-4">
//                     {pendingProviders.map((user) => (
//                         <UserRequestCard key={user._id} user={user} />
//                     ))}
//                 </div>
//             )}
//         </div>
//     );
// }



import { getPendingProviders } from "@/lib/actions/admin.actions";
import { UserRequestCard } from "@/components/admin/user-request-card";

// ✅ Add this line here as well
export const dynamic = 'force-dynamic';

export default async function ProviderRequestsPage() {
    const pendingProviders = await getPendingProviders();

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Pending Provider Requests</h2>
            {pendingProviders.length === 0 ? (
                <p>There are no pending requests.</p>
            ) : (
                <div className="space-y-4">
                    {pendingProviders.map((user) => (
                        <UserRequestCard key={user._id} user={user} />
                    ))}
                </div>
            )}
        </div>
    );
}