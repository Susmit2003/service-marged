// "use client";
// import { useEffect, useState } from "react";
// import io from "socket.io-client";
// import { getProviderBookings } from "@/lib/actions/booking.actions";
// import { getUserProfile } from "@/lib/actions/user.actions";
// import { ProviderBookingCard } from "@/components/custom/provider-booking-card";
// import { Card, CardHeader, CardTitle } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { CalendarOff } from "lucide-react";
// import type { Booking, UserProfile } from "@/types";

// const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000";

// export default function ProviderSchedulePage() {
//     const [bookings, setBookings] = useState<Booking[]>([]);
//     const [user, setUser] = useState<UserProfile | null>(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         async function fetchData() {
//             try {
//                 const [bookingsData, userData] = await Promise.all([
//                     getProviderBookings(),
//                     getUserProfile(),
//                 ]);
//                 setBookings(bookingsData);
//                 setUser(userData);
//             } catch (error) {
//                 console.error("Failed to fetch provider data:", error);
//             } finally {
//                 setLoading(false);
//             }
//         }
//         fetchData();
//     }, []);

//     useEffect(() => {
//         if (!user?.id) return;
//         const socket = io(SOCKET_URL, {
//             transports: ["websocket"],
//             withCredentials: true,
//         });
//         socket.emit("joinProviderRoom", user.id);
//         async function handleBookingUpdated() {
//             try {
//                 const updated = await getProviderBookings();
//                 setBookings(updated);
//             } catch (error) {
//                 console.error("Failed to refetch provider bookings:", error);
//             }
//         }
//         socket.on("bookingUpdated", handleBookingUpdated);
//         return () => {
//             socket.off("bookingUpdated", handleBookingUpdated);
//             socket.emit("leaveProviderRoom", user.id);
//         };
//     }, [user?.id]);

//     if (loading) return <div>Loading...</div>;

//     const pending = bookings.filter((b) => b.status === "pending");
//     const active = bookings.filter((b) => b.status === "confirmed" || b.status === "in-progress");
//     const completed = bookings.filter((b) => ["completed", "incompleted", "rejected", "cancelled"].includes(b.status));

//     return (
//         <div className="space-y-8">
//             <header>
//                 <h1 className="font-headline text-4xl font-bold">Your Booking Schedule</h1>
//                 <p className="mt-2 text-lg text-muted-foreground">
//                     Manage your incoming service requests and view your appointments.
//                 </p>
//             </header>

//             <Tabs defaultValue="pending" className="w-full">
//                 <TabsList className="grid w-full grid-cols-3">
//                     <TabsTrigger value="pending">Pending ({pending.length})</TabsTrigger>
//                     <TabsTrigger value="active">Active ({active.length})</TabsTrigger>
//                     <TabsTrigger value="completed">History ({completed.length})</TabsTrigger>
//                 </TabsList>

//                 <TabsContent value="pending" className="mt-6">
//                     {pending.length > 0 ? (
//                         <div className="flex flex-col gap-6">
//                             {user && pending.map((booking) => (
//                                 <ProviderBookingCard key={booking._id} booking={booking} user={user} />
//                             ))}
//                         </div>
//                     ) : (
//                         <EmptyState title="No Pending Requests" />
//                     )}
//                 </TabsContent>

//                 <TabsContent value="active" className="mt-6">
//                     {active.length > 0 ? (
//                         <div className="flex flex-col gap-6">
//                             {user && active.map((booking) => (
//                                 <ProviderBookingCard key={booking._id} booking={booking} user={user} />
//                             ))}
//                         </div>
//                     ) : (
//                         <EmptyState title="No Active Bookings" />
//                     )}
//                 </TabsContent>

//                 <TabsContent value="completed" className="mt-6">
//                     {completed.length > 0 ? (
//                         <div className="flex flex-col gap-6">
//                             {user && completed.map((booking) => (
//                                 <ProviderBookingCard key={booking._id} booking={booking} user={user} />
//                             ))}
//                         </div>
//                     ) : (
//                         <EmptyState title="No Completed Bookings" />
//                     )}
//                 </TabsContent>
//             </Tabs>
//         </div>
//     );
// }

// const EmptyState = ({ title }: { title: string }) => (
//     <div className="flex items-center justify-center h-full py-16">
//         <Card className="text-center w-full max-w-lg p-8">
//             <CardHeader>
//                 <CalendarOff className="mx-auto h-16 w-16 text-muted-foreground/50 mb-4" />
//                 <CardTitle className="font-headline text-2xl">{title}</CardTitle>
//             </CardHeader>
//         </Card>
//     </div>
// );



 // frontend/src/app/dashboard/provider-schedule/page.tsx

// "use client";

// import { useEffect, useState } from "react";
// import io from "socket.io-client";
// import { getProviderBookings } from "@/lib/actions/booking.actions";
// import { getUserProfile } from "@/lib/actions/user.actions";
// import { ProviderBookingCard } from "@/components/custom/provider-booking-card";
// import { Card, CardHeader, CardTitle } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { CalendarOff, Loader2 } from "lucide-react"; // Import Loader2
// import type { Booking, UserProfile } from "@/types";

// const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000";

// export default function ProviderSchedulePage() {
//     const [bookings, setBookings] = useState<Booking[]>([]);
//     const [user, setUser] = useState<UserProfile | null>(null);
//     const [loading, setLoading] = useState(true);

//     // ✅ This function is your source of truth for fetching data
//     const fetchData = async () => {
//         try {
//             const bookingsData = await getProviderBookings();
//             setBookings(bookingsData);
//         } catch (error) {
//             console.error("Failed to fetch provider bookings:", error);
//             // Optionally set an error state here
//         }
//     };

//     // Initial data fetch when the component mounts
//     useEffect(() => {
//         async function initialFetch() {
//             setLoading(true);
//             try {
//                 // Fetch both the user and their bookings
//                 const userData = await getUserProfile();
//                 setUser(userData);
//                 await fetchData(); // Use the main fetch function
//             } catch (error) {
//                 console.error("Failed to fetch initial data:", error);
//             } finally {
//                 setLoading(false);
//             }
//         }
//         initialFetch();
//     }, []);

//     // 🚀 START: REAL-TIME UPDATE LOGIC
//     useEffect(() => {
//         // Only connect if we have a user
//         if (!user?._id) return; // Use the correct user ID property, e.g., _id

//         const socket = io(SOCKET_URL, {
//             transports: ["websocket"],
//             withCredentials: true,
//         });

//         // Listen for the 'bookingStatusChanged' event from the server
//         socket.on("bookingStatusChanged", () => {
//             console.log("Booking status changed, refetching provider schedule...");
//             // When an update happens, simply re-run your fetching function
//             fetchData();
//         });
        
//         // No need for "join" or "leave" events; the new backend handles this automatically

//         // Disconnect the socket when the component unmounts
//         return () => {
//             socket.disconnect();
//         };
//     }, [user]); // This effect depends only on the user object
//     // 🚀 END: REAL-TIME UPDATE LOGIC

//     if (loading) {
//         return (
//             <div className="flex justify-center items-center h-64">
//                 <Loader2 className="h-8 w-8 animate-spin" />
//             </div>
//         );
//     }

//     const pending = bookings.filter((b) => b.status === "pending");
//     const active = bookings.filter((b) => b.status === "confirmed" || b.status === "in-progress");
//     const history = bookings.filter((b) => ["completed", "incompleted", "declined", "cancelled"].includes(b.status));

//     // The rest of your JSX remains exactly the same...
//     return (
//         <div className="space-y-8">
//             {/* Header */}
//             <header>
//                 <h1 className="font-headline text-4xl font-bold">Your Booking Schedule</h1>
//                 <p className="mt-2 text-lg text-muted-foreground">
//                     Manage your incoming service requests and view your appointments.
//                 </p>
//             </header>
//             {/* Tabs */}
//             <Tabs defaultValue="pending" className="w-full">
//                 <TabsList className="grid w-full grid-cols-3">
//                     <TabsTrigger value="pending">Requests ({pending.length})</TabsTrigger>
//                     <TabsTrigger value="active">Active & Upcoming ({active.length})</TabsTrigger>
//                     <TabsTrigger value="history">History ({history.length})</TabsTrigger>
//                 </TabsList>
//                 <TabsContent value="pending" className="mt-6">
//                     {pending.length > 0 ? (
//                         <div className="flex flex-col gap-6">
//                             {user && pending.map((booking: Booking) => (
//                                 <ProviderBookingCard key={booking._id} booking={booking} user={user} />
//                             ))}
//                         </div>
//                     ) : (
//                         <EmptyState title="No Pending Requests" />
//                     )}
//                 </TabsContent>
//                 <TabsContent value="active" className="mt-6">
//                     {active.length > 0 ? (
//                          <div className="flex flex-col gap-6">
//                             {user && active.map((booking: Booking) => (
//                                 <ProviderBookingCard key={booking._id} booking={booking} user={user} />
//                             ))}
//                         </div>
//                     ) : (
//                         <EmptyState title="No Active Bookings" />
//                     )}
//                 </TabsContent>
//                  <TabsContent value="history" className="mt-6">
//                     {history.length > 0 ? (
//                         <div className="flex flex-col gap-6">
//                              {user && history.map((booking: Booking) => (
//                                 <ProviderBookingCard key={booking._id} booking={booking} user={user} />
//                             ))}
//                         </div>
//                     ) : (
//                         <EmptyState title="No Booking History" />
//                     )}
//                 </TabsContent>
//             </Tabs>
//         </div>
//     );
// }

// const EmptyState = ({ title }: { title: string }) => (
//     <div className="flex items-center justify-center h-full py-16">
//         <Card className="text-center w-full max-w-lg p-8">
//             <CardHeader>
//                 <CalendarOff className="mx-auto h-16 w-16 text-muted-foreground/50 mb-4" />
//                 <CardTitle className="font-headline text-2xl">{title}</CardTitle>
//             </CardHeader>
//         </Card>
//     </div>
// );


// frontend/src/app/dashboard/provider-schedule/page.tsx
"use client";

import { useEffect, useState, useRef } from "react";
import { io, Socket } from "socket.io-client";
import Cookies from 'js-cookie';
import { getProviderBookings} from "@/lib/actions/booking.actions";
import { getUserProfile } from "@/lib/actions/user.actions";
import { ProviderBookingCard } from "@/components/custom/provider-booking-card";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarOff, Loader2 } from "lucide-react";
import type { Booking, UserProfile } from "@/types";

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000";

export default function ProviderSchedulePage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [user, setUser] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    
    // ✅ This holds our stable socket connection
    const socketRef = useRef<Socket | null>(null);

    // ✅ This is your reliable data fetching function
    const fetchData = async () => {
        try {
            console.log("Fetching latest provider bookings...");
            const bookingsData = await getProviderBookings();
            setBookings(bookingsData);
        } catch (error) {
            console.error("Failed to fetch provider bookings:", error);
        }
    };

    // This useEffect runs once on mount to get initial data
    useEffect(() => {
        async function initialFetch() {
            setLoading(true);
            try {
                const userData = await getUserProfile();
                setUser(userData);
                
                const bookingsData = await getProviderBookings();
                setBookings(bookingsData);

            } catch (error) {
                console.error("Failed to fetch initial data:", error);
            } finally {
                setLoading(false);
            }
        }
        initialFetch();
    }, []);

    // ✅ This useEffect manages the stable, real-time connection
    useEffect(() => {
        if (!user) return;

        // Connect only if we don't already have a connection
        const token = Cookies.get('authToken');
        
        if (!socketRef.current) {
            socketRef.current = io(SOCKET_URL, {
                transports: ["websocket"],
                withCredentials: true,
                auth: { token }
            });

            socketRef.current.on('connect', () => {
                console.log(`[Socket] <<< Connected successfully for Provider Schedule: ${socketRef.current?.id}`);
            });

            // This is the listener. When it hears the signal, it re-fetches data.
            socketRef.current.on("bookingStatusChanged", () => {
                // This log confirms the client is RECEIVING the signal.
                console.log("[Socket] <<< Heard 'bookingStatusChanged' event! Refreshing data.");
                fetchData();
            });

             socketRef.current.on('disconnect', () => {
                console.log('[Socket] <<< Disconnected.');
            });
        }

        // This function runs only when the component is unmounted (e.g., you navigate away)
        return () => {
            if (socketRef.current) {
                console.log("[Socket] <<< Cleaning up and disconnecting socket.");
                socketRef.current.disconnect();
                socketRef.current = null;
            }
        };
    }, [user]);

    if (loading) {
        return <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }
    
    // ... (rest of your JSX is perfect, no changes needed)
    const pending = bookings.filter((b) => b.status === "pending");
    const active = bookings.filter((b) => b.status === "confirmed" || b.status === "in-progress");
    const history = bookings.filter((b) => ["completed", "incompleted", "declined", "cancelled"].includes(b.status));

    return (
        <div className="space-y-8">
            <header>
                 <h1 className="font-headline text-4xl font-bold">Your Booking Schedule</h1>
                 <div className="flex items-start gap-3 mt-2">
  <div className="w-1.5 h-12 bg-gradient-to-b from-primary to-blue-600 rounded-full mt-1"></div>
  <p className="text-lg text-muted-foreground leading-relaxed">
    Manage your incoming service requests and view your appointments with professional efficiency.
  </p>
</div>
            </header>
            <Tabs defaultValue="pending" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="pending">Requests ({pending.length})</TabsTrigger>
                    <TabsTrigger value="active">Active & Upcoming ({active.length})</TabsTrigger>
                    <TabsTrigger value="history">History ({history.length})</TabsTrigger>
                </TabsList>
                <TabsContent value="pending" className="mt-6">
                    {pending.length > 0 ? (
                        <div className="flex flex-col gap-6">
                            {user && pending.map((booking) => (
                                <ProviderBookingCard key={booking._id} booking={booking} user={user} />
                            ))}
                        </div>
                    ) : ( <EmptyState title="No Pending Requests" /> )}
                </TabsContent>
                <TabsContent value="active" className="mt-6">
                    {active.length > 0 ? (
                        <div className="flex flex-col gap-6">
                            {user && active.map((booking) => (
                                <ProviderBookingCard key={booking._id} booking={booking} user={user} />
                            ))}
                        </div>
                    ) : ( <EmptyState title="No Active Bookings" /> )}
                </TabsContent>
                <TabsContent value="history" className="mt-6">
                     {history.length > 0 ? (
                        <div className="flex flex-col gap-6">
                            {user && history.map((booking) => (
                                <ProviderBookingCard key={booking._id} booking={booking} user={user} />
                            ))}
                        </div>
                    ) : ( <EmptyState title="No Booking History" /> )}
                </TabsContent>
            </Tabs>
        </div>
    );
}
// ... EmptyState component
const EmptyState = ({ title }: { title: string }) => (
    <div className="flex items-center justify-center h-full py-16">
        <Card className="text-center w-full max-w-lg p-8">
            <CardHeader>
                <CalendarOff className="mx-auto h-16 w-16 text-muted-foreground/50 mb-4" />
                <CardTitle className="font-headline text-2xl">{title}</CardTitle>
            </CardHeader>
        </Card>
    </div>
);