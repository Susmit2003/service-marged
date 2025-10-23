// // "use client";
// // import { getUserBookings } from "@/lib/actions/booking.actions";
// // import { UserBookingCard } from "@/components/custom/user-booking-card";
// // import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
// // import { ClipboardList } from "lucide-react";
// // import type { Booking } from "@/types";
// // import { useEffect, useState } from "react";
// // import io from "socket.io-client";
// // import { useAuth } from "@/context/auth-context";

// // const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000"; // Keep existing URL logic

// // export default function MyBookingsPage() {
// //   const { currentUser } = useAuth();
// //   const [bookings, setBookings] = useState<Booking[]>([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     async function fetchBookings() {
// //       setLoading(true);
// //       try {
// //         const data = await getUserBookings();
// //         setBookings(data);
// //       } catch (error) {
// //         console.error("Failed to fetch user bookings:", error);
// //       } finally {
// //         setLoading(false);
// //       }
// //     }
// //     fetchBookings();
// //   }, []);

// //   useEffect(() => {
// //     if (!currentUser) return;
// //     const socket = io(SOCKET_URL, {
// //       transports: ["websocket"],
// //       withCredentials: true,
// //     });
// //     socket.emit("joinUserRoom", currentUser.id);
// //     async function handleBookingUpdated() {
// //       try {
// //         const updated = await getUserBookings();
// //         setBookings(updated);
// //       } catch (error) {
// //         console.error("Failed to refetch user bookings:", error);
// //       }
// //     }
// //     socket.on("bookingUpdated", handleBookingUpdated);
// //     return () => {
// //       socket.off("bookingUpdated", handleBookingUpdated);
// //       socket.emit("leaveUserRoom", currentUser.id);
// //     };
// //   }, [currentUser]);

// //   if (loading) return <div>Loading...</div>;
// //   if (bookings.length === 0) {
// //     return (
// //       <div className="flex items-center justify-center h-full">
// //         <Card className="text-center w-full max-w-lg p-8">
// //           <CardHeader>
// //             <ClipboardList className="mx-auto h-16 w-16 text-muted-foreground/50 mb-4" />
// //             <CardTitle className="font-headline text-2xl">You Have No Bookings</CardTitle>
// //             <CardDescription>
// //               Your requested, scheduled, and completed services will appear here.
// //             </CardDescription>
// //           </CardHeader>
// //         </Card>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="space-y-8">
// //       <header>
// //         <h1 className="font-headline text-4xl font-bold">My Bookings</h1>
// //         <p className="mt-2 text-lg text-muted-foreground">
// //           Track the status of your service requests and view your booking history.
// //         </p>
// //       </header>

// //       <div className="flex flex-col gap-6">
// //         {bookings.map((booking) => (
// //           <UserBookingCard key={booking.id} booking={booking} />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }





"use client";

import { useEffect, useState } from "react";
import io from "socket.io-client";
import Cookies from 'js-cookie';
import { getUserBookings } from "@/lib/actions/booking.actions";
import { UserBookingCard } from "@/components/custom/user-booking-card";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, ClipboardList } from "lucide-react"; // Import Loader2
import type { Booking } from "@/types";
import { useAuth } from "@/context/auth-context";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"; // Import Tabs components

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000";

export default function MyBookingsPage() {
  const { currentUser } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ This function is your source of truth for fetching the latest bookings
  const fetchBookings = async () => {
    try {
      const data = await getUserBookings();
      setBookings(data);
    } catch (error) {
      console.error("Failed to fetch user bookings:", error);
    }
  };

  // This useEffect handles the initial data load
  useEffect(() => {
    setLoading(true);
    fetchBookings().finally(() => setLoading(false));
  }, []);

  // 🚀 START: REAL-TIME UPDATE LOGIC
  useEffect(() => {
    // Only connect to the socket if the user is logged in
    if (!currentUser?._id) return;

    const token = Cookies.get('authToken');
    const socket = io(SOCKET_URL, {
      transports: ["websocket"],
      withCredentials: true,
      auth: { token }
    });

    // Listen for the correct event from the backend
    socket.on("bookingStatusChanged", () => {
      console.log("Booking status changed, refetching user bookings...");
      // When an update is received, just call your fetch function again
      fetchBookings();
    });

    // NOTE: You no longer need to emit "join" or "leave" events.
    // The backend now handles this automatically upon connection.

    // Disconnect the socket when the component is unmounted
    return () => {
      socket.disconnect();
    };
  }, [currentUser]); // This effect runs when the user object is available
  // 🚀 END: REAL-TIME UPDATE LOGIC

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <Card className="text-center w-full max-w-lg p-8">
          <CardHeader>
            <ClipboardList className="mx-auto h-16 w-16 text-muted-foreground/50 mb-4" />
            <CardTitle className="font-headline text-2xl">You Have No Bookings</CardTitle>
            <CardDescription>
              Your requested, scheduled, and completed services will appear here.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }
  
  // Filter bookings into categories for a better UI
  const pending = bookings.filter((b: any) => ['pending', 'confirmed'].includes(b.status));
  const active = bookings.filter((b: any) => b.status === 'in-progress');
  const history = bookings.filter((b: any) => ['completed', 'cancelled', 'declined', 'incompleted'].includes(b.status));

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-headline text-4xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">My Bookings</h1>
        <p className="mt-2 text-lg text-muted-foreground ">
          Track the status of your service requests and view your booking history.
        </p>
      </header>

      {/* Organize bookings into tabs */}
      <Tabs defaultValue="pending">
        <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pending">Pending & Upcoming</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="pending" className="mt-6">
            <div className="space-y-4">
                {pending.length > 0 ? pending.map((booking: Booking) => (
                    <UserBookingCard key={booking._id} booking={booking} />
                )) : <p className="text-muted-foreground text-center py-8">No pending or upcoming bookings.</p>}
            </div>
        </TabsContent>
        <TabsContent value="active" className="mt-6">
            <div className="space-y-4">
                {active.length > 0 ? active.map((booking: Booking) => (
                    <UserBookingCard key={booking._id} booking={booking} />
                )) : <p className="text-muted-foreground text-center py-8">No active bookings right now.</p>}
            </div>
        </TabsContent>
        <TabsContent value="history" className="mt-6">
            <div className="space-y-4">
                {history.length > 0 ? history.map((booking: Booking) => (
                    <UserBookingCard key={booking._id} booking={booking} />
                )) : <p className="text-muted-foreground text-center py-8">No past bookings.</p>}
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}



