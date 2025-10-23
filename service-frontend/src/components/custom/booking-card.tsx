// "use client";

// import { useState } from 'react';
// import type { Booking } from '@/types';
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { Star, CalendarDays, Clock, MapPin, Repeat, MessageSquare, Loader2, KeyRound, Info } from 'lucide-react';
// import { RatingStars } from '@/components/custom/rating-stars';
// import Link from 'next/link';
// import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog";
// import { Textarea } from '@/components/ui/textarea';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';
// import { cancelBookingAsUser } from '@/lib/actions/booking.actions';
// import { addReview } from '@/lib/actions/review.actions';
// import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
// import { currencySymbols, CUSTOMER_CANCELLATION_FEE, CANCELLATION_FEE_TO_PROVIDER } from '@/lib/constants';
// import { createRazorpayOrder } from '@/lib/actions/razorpay.actions';
// import { useAuth } from '@/context/auth-context';
// import { FormattedDate } from './FormattedDate';
// import InsufficientBalanceModal from '@/components/ui/InsufficientBalanceModal';

// // Add a stub for updateBookingStatusOptimistic if not imported from elsewhere
// function updateBookingStatusOptimistic(bookingId: string, status: string) {
//   // This is a placeholder. Replace with actual implementation if needed.
//   return Promise.resolve();
// }

// declare global {
// 	interface Window {
// 		Razorpay: any;
// 	}
// }

// interface BookingCardProps {
// 	booking: Booking;
// }

// export function BookingCard({ booking: initialBooking }: BookingCardProps) {
//   const [booking, setBooking] = useState(initialBooking);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);
//   const [rating, setRating] = useState(0);
//   const [reviewText, setReviewText] = useState("");
//   const [showInsufficientBalanceModal, setShowInsufficientBalanceModal] = useState(false);
//   const [requiredAmount, setRequiredAmount] = useState(20); // Default, can be set from error
//   const { toast } = useToast();
//   const { currentUser } = useAuth();
// //       </Card>
      
// //       <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
// //         <DialogContent className="sm:max-w-[425px]">
// //           <DialogHeader>
// //             <DialogTitle className="font-headline">Rate "{booking.service?.title || booking.serviceTitle}"</DialogTitle>
// //             <DialogDescription>
// //               Share your experience with {booking.providerName}.
// //             </DialogDescription>
// //           </DialogHeader>
// //           <div className="py-4 space-y-4">
// //             <div>
// //               <Label className="text-base mb-2 block text-center">Your Rating</Label>
// //               <div className="flex justify-center">
// //                 <RatingStars rating={rating} onRatingChange={setRating} interactive size={32} />
// //               </div>
// //             </div>
// //             <div>
// //               <Label htmlFor="reviewText" className="text-base">Your Review (Optional)</Label>
// //               <Textarea
// //                 id="reviewText"
// //                 value={reviewText}
// //                 onChange={(e) => setReviewText(e.target.value)}
// //                 placeholder="Tell us more about your experience..."
// //                 className="min-h-[100px]"
// //               />
// //             </div>
// //           </div>
// //           <DialogFooter>
// //             <DialogClose asChild>
// //                <Button type="button" variant="outline">Cancel</Button>
// //             </DialogClose>
// //             <Button type="button" onClick={handleSubmitReview} disabled={isLoading || rating === 0}>
// //               {isLoading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
// //               {isLoading ? "Submitting..." : "Submit Review"}
// //             </Button>
// //           </DialogFooter>
// //         </DialogContent>
// //       </Dialog>
// //     </>
// //   );
// // }






// // // "use client";

// // // import { useState } from 'react';
// // // import type { Booking } from '@/types';
// // // import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
// // // import { Badge } from '@/components/ui/badge';
// // // import { Button } from '@/components/ui/button';
// // // import { Star, CalendarDays, Clock, MapPin, Repeat, MessageSquare, Loader2, KeyRound, Info } from 'lucide-react';
// // // import { RatingStars } from '@/components/custom/rating-stars';
// // // import Link from 'next/link';
// // // import {
// // //   Dialog,
// // //   DialogContent,
// // //   DialogDescription,
// // //   DialogHeader,
// // //   DialogTitle,
// // //   DialogFooter,
// // //   DialogClose
// // // } from "@/components/ui/dialog";
// // // import { Textarea } from '@/components/ui/textarea';
// // // import { Label } from '@/components/ui/label';
// // // import { useToast } from '@/hooks/use-toast';
// // // import { cancelBookingAsUser } from '@/lib/actions/booking.actions';
// // // import { addReview } from '@/lib/actions/review.actions';
// // // import {
// // //   AlertDialog,
// // //   AlertDialogAction,
// // //   AlertDialogCancel,
// // //   AlertDialogContent,
// // //   AlertDialogDescription,
// // //   AlertDialogFooter,
// // //   AlertDialogHeader,
// // //   AlertDialogTitle,
// // //   AlertDialogTrigger,
// // // } from "@/components/ui/alert-dialog";
// // // import { currencySymbols, CUSTOMER_CANCELLATION_FEE, CANCELLATION_FEE_TO_PROVIDER } from '@/lib/constants';
// // // import { createRazorpayOrder } from '@/lib/actions/razorpay.actions';
// // // import { useAuth } from '@/context/auth-context';
// // // import { FormattedDate } from './FormattedDate';

// // // declare global {
// // //     interface Window {
// // //         Razorpay: any;
// // //     }
// // // }

// // // interface BookingCardProps {
// // //     booking: Booking;
// // // }

// // // export function BookingCard({ booking: initialBooking }: BookingCardProps) {
// // //   const [booking, setBooking] = useState(initialBooking);
// // //   const [isLoading, setIsLoading] = useState(false);
// // //   const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);
// // //   const [rating, setRating] = useState(0);
// // //   const [reviewText, setReviewText] = useState("");
// // //   const { toast } = useToast();
// // //   const { currentUser } = useAuth();

// // //   const handleOpenReviewModal = () => {
// // //     setRating(booking.userFeedback?.stars || 0);
// // //     setReviewText(booking.userFeedback?.text || "");
// // //     setIsReviewDialogOpen(true);
// // //   };

// // //   const handleSubmitReview = async () => {
// // //     if (rating === 0) {
// // //       toast({ title: "Please provide a rating.", variant: "destructive" });
// // //       return;
// // //     }
// // //     setIsLoading(true);
    
// // //     try {
// // //       const result = await addReview({ bookingId: booking.id, rating, reviewText });
// // //       if (result.error) throw new Error(result.error);
// // //       setBooking(result.booking); // Assuming the backend returns the updated booking
// // //       toast({ title: "Success", description: "Your review has been submitted." });
// // //       setIsReviewDialogOpen(false);
// // //     } catch (error) {
// // //       toast({ title: "Error", description: (error as Error).message || "Failed to submit review.", variant: "destructive" });
// // //     } finally {
// // //       setIsLoading(false);
// // //     }
// // //   };

// 	const handleCancellationPayment = async () => {
// 		setIsLoading(true);
// 		if (!currentUser) {
// 			toast({ title: "Error", description: "You must be logged in.", variant: "destructive" });
// 			setIsLoading(false);
// 			return;
// 		}
// 			try {
// 				const response = await createRazorpayOrder(CUSTOMER_CANCELLATION_FEE * 100); // Convert to paisa
// 			if (response.error || !response.order || !response.key) {
// 				throw new Error(response.error || "Failed to create payment order.");
// 			}

// 			const options = {
// 				key: response.key,
// 				amount: response.order.amount,
// 				currency: response.order.currency,
// 				name: "SarviQ Cancellation Fee",
// 				description: `Fee for cancelling booking #${booking.id.slice(-6)}`,
// 				order_id: response.order.id,
// 				handler: async function (res: any) {
// 														try {
// 																											const result = await cancelBookingAsUser(booking.id, true);
// 																											if (result?.error) {
// 																																if (result.code === 402 && result.requiredAmount) {
// 																																	console.log('Insufficient balance response:', result);
// 																																	setRequiredAmount(result.requiredAmount);
// 																																	setShowInsufficientBalanceModal(true);
// 																																	return;
// 																												} else {
// 																													toast({ title: "Error", description: result.message || "Failed to cancel booking.", variant: "destructive" });
// 																													return;
// 																												}
// 																											}
// 																											await updateBookingStatusOptimistic(booking.id, 'cancelled');
// 																											setBooking(prev => ({ ...prev, status: 'cancelled' }));
// 																											toast({ title: "Booking Cancelled", description: "The booking has been cancelled and the fee paid." });
// 											} catch (error: any) {
// 												if (error?.response?.status === 402 || (error?.message && error.message.includes('Insufficient balance'))) {
// 													const match = error.message.match(/₹(\d+)/);
// 													if (match) setRequiredAmount(Number(match[1]));
// 													setShowInsufficientBalanceModal(true);
// 													return; // Do NOT show toast for 402
// 												} else {
// 													toast({ title: "Error", description: error.message, variant: "destructive" });
// 												}
// 											}
// 				},
// 				prefill: {
// 					name: currentUser?.name,
// 					contact: currentUser?.mobile
// 				},
// 				theme: { color: "#64B5F6" }
// 			};

// 			const rzp = new window.Razorpay(options);
// 			rzp.on('payment.failed', (res: any) => {
// 				// Only show toast if not 402
// 				if (res?.error?.code !== 402 && !String(res?.error?.description).includes('Insufficient balance')) {
// 					toast({ title: "Payment Failed", description: res.error.description, variant: "destructive" });
// 				}
// 				setIsLoading(false);
// 			});
// 			rzp.open();
// 			} catch (error: any) {
// 				// Check for structured backend error response
// 				const responseData = error?.response?.data;
// 				if (error?.response?.status === 402 && responseData?.requiredAmount) {
// 					setRequiredAmount(responseData.requiredAmount);
// 					setShowInsufficientBalanceModal(true);
// 					// Do NOT show toast for 402
// 				} else if (error?.response?.status === 402) {
// 					// Fallback: try to extract amount from message
// 					const match = error.message.match(/₹(\d+)/);
// 					if (match) setRequiredAmount(Number(match[1]));
// 					setShowInsufficientBalanceModal(true);
// 				} else {
// 					toast({ title: "Error", description: error.message, variant: "destructive" });
// 				}
// 			} finally {
// 				setIsLoading(false);
// 			}
// 	};
// // //         return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
// // //       default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
// // //     }
// // //   };
  
// // //   const currencySymbol = currencySymbols[booking.currency || 'INR'] || '$';
// // //   const isFeePaid = booking.paymentStatus === 'fee_paid' || booking.paymentStatus === 'paid';
// // //   const canLeaveReview = booking.status === 'completed' && !booking.userFeedback;
// // //   const canBookAgain = booking.status === 'completed' || booking.status === 'cancelled';

// // //   return (
// // //     <>
// // //       <Card key={booking.id} className="shadow-lg overflow-hidden">
// // //         <CardHeader className="bg-secondary/20 p-4 md:p-6">
// // //           <div className="flex flex-col md:flex-row justify-between md:items-center gap-2">
// // //             <CardTitle className="font-headline text-xl md:text-2xl">{booking.service?.title || booking.serviceTitle}</CardTitle>
// // //             <Badge className={`text-xs px-3 py-1 ${getStatusColor(booking.status)}`}>{booking.status}</Badge>
// // //           </div>
// // //           <CardDescription className="text-sm mt-1">
// // //             With: {booking.providerName}
// // //             {booking.status === 'cancelled' && booking.cancelledBy && booking.cancelledAt && (
// // //               <span className="block text-red-500 mt-1">
// // //                 Cancelled by {booking.cancelledBy === 'user' ? 'You' : 'Provider'} on <FormattedDate date={booking.cancelledAt} />
// // //               </span>
// // //             )}
// // //           </CardDescription>
// // //         </CardHeader>
// // //         <CardContent className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6">
// // //           <div className="space-y-1">
// // //             <p className="flex items-center text-sm"><CalendarDays className="h-4 w-4 mr-2 text-primary" /> Date: <FormattedDate date={booking.bookingDate} /></p>
// // //             <p className="flex items-center text-sm"><Clock className="h-4 w-4 mr-2 text-primary" /> Time: {booking.timeSlot}</p>
// // //             <p className="flex items-start text-sm"><MapPin className="h-4 w-4 mr-2 text-primary mt-0.5" /> Address: {booking.address.line1}, {booking.address.city}</p>
// // //           </div>
// // //           <div className="space-y-1">
// // //             <p className="text-sm">Platform Fee: {isFeePaid ? `${currencySymbol}${booking.totalPrice.toFixed(2)}` : 'Pending'}</p>
// // //             <p className="text-sm">Payment Status: <span className="font-medium capitalize">{booking.paymentStatus?.replace('_', ' ') || 'N/A'}</span></p>
// // //             <p className="text-sm text-muted-foreground">Requested on: <FormattedDate date={booking.createdAt} /></p>
// // //           </div>
// // //           {booking.status === 'confirmed' && booking.serviceVerificationCode && (
// // //             <div className="md:col-span-2 mt-2">
// // //                 <div className="bg-primary/10 border-2 border-dashed border-primary/50 rounded-lg p-3 text-center">
// // //                     <Label className="text-sm font-semibold text-primary-foreground/80 flex items-center justify-center mb-1"><KeyRound className="mr-2 h-4 w-4"/>Service Verification Code</Label>
// // //                     <p className="text-3xl font-bold tracking-widest text-primary font-mono">{booking.serviceVerificationCode}</p>
// // //                     <p className="text-xs text-muted-foreground mt-1 flex items-center justify-center gap-1"><Info className="h-3 w-3" />Share this with the provider upon arrival.</p>
// // //                 </div>
// // //             </div>
// // //           )}
// // //         </CardContent>
// // //         <CardFooter className="bg-secondary/10 p-4 md:p-6 flex flex-col sm:flex-row justify-between items-center gap-3">
// // //           <div className="w-full sm:w-auto">
// // //             {booking.userFeedback ? (
// // //               <RatingStars rating={booking.userFeedback.stars} size={20} />
// // //             ) : canLeaveReview ? (
// // //               <Button variant="outline" onClick={handleOpenReviewModal}>
// // //                 <Star className="mr-2 h-4 w-4" /> Rate Service
// // //               </Button>
// // //             ) : null}
// // //           </div>
// // //           <div className="flex gap-2 w-full sm:w-auto">
// // //             <Button variant="ghost" size="sm" className="w-full sm:w-auto">
// // //               <MessageSquare className="mr-2 h-4 w-4" /> Contact Provider
// // //             </Button>
// // //             {(booking.status === 'confirmed' || booking.status === 'in-progress') && (
// // //                <AlertDialog>
// // //                   <AlertDialogTrigger asChild>
// // //                     <Button variant="destructive" size="sm" className="w-full sm:w-auto" disabled={isLoading}>Cancel Booking</Button>
// // //                   </AlertDialogTrigger>
// // //                   <AlertDialogContent>
// // //                     <AlertDialogHeader>
// // //                       <AlertDialogTitle>Confirm Cancellation</AlertDialogTitle>
// // //                       <AlertDialogDescription>
// // //                         A non-refundable cancellation fee of <span className="font-bold">{currencySymbol}{CUSTOMER_CANCELLATION_FEE}</span> is required. 
// // //                         A portion of this fee ({currencySymbol}{CANCELLATION_FEE_TO_PROVIDER}) will be paid to the provider for their time.
// // //                       </AlertDialogDescription>
// // //                     </AlertDialogHeader>
// // //                     <AlertDialogFooter>
// // //                       <AlertDialogCancel>Back</AlertDialogCancel>
// // //                       <AlertDialogAction onClick={handleCancellationPayment} disabled={isLoading}>
// // //                         {isLoading ? <Loader2 className="animate-spin" /> : `Pay & Cancel`}
// // //                       </AlertDialogAction>
// // //                     </AlertDialogFooter>
// // //                   </AlertDialogContent>
// // //                 </AlertDialog>
// // //             )}
// // //              {canBookAgain && (
// // //               <Link href={`/all-services/${booking.serviceId}/book`}>
// // //                 <Button variant="outline" size="sm" className="w-full sm:w-auto">
// // //                   <Repeat className="mr-2 h-4 w-4" /> Book Again
// // //                 </Button>
// // //               </Link>
// // //             )}
// // //           </div>
// // //         </CardFooter>
// // //       </Card>
      
// // //       <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
// // //         <DialogContent className="sm:max-w-[425px]">
// // //           <DialogHeader>
// // //             <DialogTitle className="font-headline">Rate "{booking.service?.title || booking.serviceTitle}"</DialogTitle>
// // //             <DialogDescription>
// // //               Share your experience with {booking.providerName}.
// // //             </DialogDescription>
// // //           </DialogHeader>
// // //           <div className="py-4 space-y-4">
// // //             <div>
// // //               <Label className="text-base mb-2 block text-center">Your Rating</Label>
// // //               <div className="flex justify-center">
// // //                 <RatingStars rating={rating} onRatingChange={setRating} interactive size={32} />
// // //               </div>
// // //             </div>
// // //             <div>
// // //               <Label htmlFor="reviewText" className="text-base">Your Review (Optional)</Label>
// // //               <Textarea
// // //                 id="reviewText"
// // //                 value={reviewText}
// // //                 onChange={(e) => setReviewText(e.target.value)}
// // //                 placeholder="Tell us more about your experience..."
// // //                 className="min-h-[100px]"
// // //               />
// // //             </div>
// // //           </div>
// // //           <DialogFooter>
// // //             <DialogClose asChild>
// // //                <Button type="button" variant="outline">Cancel</Button>
// // //             </DialogClose>
// // //             <Button type="button" onClick={handleSubmitReview} disabled={isLoading || rating === 0}>
// // //               {isLoading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
// // //               {isLoading ? "Submitting..." : "Submit Review"}
// // //             </Button>
// // //           </DialogFooter>
// // //         </DialogContent>
// // //       </Dialog>
// // //     </>
// // //   );
// // // }




// // "use client";

// // import { useState } from 'react';
// // import type { Booking } from '@/types';
// // import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
// // import { Badge } from '@/components/ui/badge';
// // import { Button } from '@/components/ui/button';
// // import { Star, CalendarDays, Clock, MapPin, Repeat, MessageSquare, Loader2, KeyRound, Info } from 'lucide-react';
// // import { RatingStars } from '@/components/custom/rating-stars';
// // import Link from 'next/link';
// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogDescription,
// //   DialogHeader,
// //   DialogTitle,
// //   DialogFooter,
// //   DialogClose
// // } from "@/components/ui/dialog";
// // import { Textarea } from '@/components/ui/textarea';
// // import { Label } from '@/components/ui/label';
// // import { useToast } from '@/hooks/use-toast';
// // import { cancelBookingAsUser } from '@/lib/actions/booking.actions';
// // import { addReview } from '@/lib/actions/review.actions';
// // import {
// //   AlertDialog,
// //   AlertDialogAction,
// //   AlertDialogCancel,
// //   AlertDialogContent,
// //   AlertDialogDescription,
// //   AlertDialogFooter,
// //   AlertDialogHeader,
// //   AlertDialogTitle,
// //   AlertDialogTrigger,
// // } from "@/components/ui/alert-dialog";
// // import { currencySymbols, CUSTOMER_CANCELLATION_FEE, CANCELLATION_FEE_TO_PROVIDER } from '@/lib/constants';
// // import { createRazorpayOrder } from '@/lib/actions/razorpay.actions';
// // import { useAuth } from '@/context/auth-context';
// // import { FormattedDate } from './FormattedDate';
// // import InsufficientBalanceModal from '@/components/ui/InsufficientBalanceModal';

// // declare global {
// //     interface Window {
// //         Razorpay: any;
// //     }
// // }

// // interface BookingCardProps {
// //     booking: Booking;
// // }

// // export function BookingCard({ booking: initialBooking }: BookingCardProps) {
// //   const [booking, setBooking] = useState(initialBooking);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);
// //   const [rating, setRating] = useState(0);
// //   const [reviewText, setReviewText] = useState("");
// //   const [showInsufficientBalanceModal, setShowInsufficientBalanceModal] = useState(false);
// //   const [requiredAmount, setRequiredAmount] = useState(20); // Default, can be set from error
// //   const { toast } = useToast();
// //   const { currentUser } = useAuth();
// 			{/* Only show modal for insufficient balance, suppress error card/toast for 402 */}
// 			{showInsufficientBalanceModal ? (
// 				<InsufficientBalanceModal onClose={() => setShowInsufficientBalanceModal(false)} requiredAmount={requiredAmount} />
// 			) : null}
// //     setReviewText(booking.userFeedback?.text || "");
// //     setIsReviewDialogOpen(true);
// //   };

// //   const handleSubmitReview = async () => {
// //     if (rating === 0) {
// //       toast({ title: "Please provide a rating.", variant: "destructive" });
// //       return;
// //     }
// //     setIsLoading(true);
    
// //     try {
// //       const result = await addReview({ bookingId: booking.id, rating, reviewText });
// //       if (result.error) throw new Error(result.error);
// //       setBooking(result.booking); // Assuming the backend returns the updated booking
// //       toast({ title: "Success", description: "Your review has been submitted." });
// //       setIsReviewDialogOpen(false);
// //     } catch (error) {
// //       toast({ title: "Error", description: (error as Error).message || "Failed to submit review.", variant: "destructive" });
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const handleCancellationPayment = async () => {
// //     setIsLoading(true);
// //     if (!currentUser) {
// //         toast({ title: "Error", description: "You must be logged in.", variant: "destructive" });
// //         setIsLoading(false);
// //         return;
// //     }
// //     try {
// //         const response = await createRazorpayOrder(CUSTOMER_CANCELLATION_FEE * 100, booking.id); // Convert to paisa
// //         if (response.error || !response.order || !response.key) {
// //             throw new Error(response.error || "Failed to create payment order.");
// //         }

// //         const options = {
// //             key: response.key,
// //             amount: response.order.amount,
// //             currency: response.order.currency,
// //             name: "SarviQ Cancellation Fee",
// //             description: `Fee for cancelling booking #${booking.id.slice(-6)}`,
// //             order_id: response.order.id,
// //             handler: async function (res: any) {
// //                 const result = await cancelBookingAsUser(booking.id, true);
// //                 if (result.error) throw new Error(result.error);
                
// //                 await updateBookingStatusOptimistic(booking.id, 'cancelled');
// //                 setBooking(prev => ({ ...prev, ...result.booking, status: 'cancelled' }));
// //                 toast({ title: "Booking Cancelled", description: "The booking has been cancelled and the fee paid." });
// //             },
// //             prefill: {
// //                 name: currentUser?.name,
// //                 contact: currentUser?.mobile
// //             },
// //             theme: { color: "#64B5F6" }
// //         };
        
// //         const rzp = new window.Razorpay(options);
// //         rzp.on('payment.failed', (res: any) => {
// //             toast({ title: "Payment Failed", description: res.error.description, variant: "destructive" });
// //             setIsLoading(false);
// //         });
// //         rzp.open();

// //     } catch (error: any) {
// //       // Check for insufficient balance error
// //       if (error?.response?.status === 402 || (error?.message && error.message.includes('Insufficient balance'))) {
// //         // Extract required amount from error message if possible
// //         const match = error.message.match(/₹(\d+)/);
// //         if (match) setRequiredAmount(Number(match[1]));
// //         setShowInsufficientBalanceModal(true);
// //       } else {
// //         toast({ title: "Error", description: error.message, variant: "destructive" });
// //       }
// //       setIsLoading(false);
// //     }
// //   };
  
// //   const getStatusColor = (status: Booking['status']) => {
// //     switch (status) {
// //       case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
// //       case 'confirmed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
// //       case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
// //       case 'in-progress': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
// //       case 'cancelled':
// //         return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
// //       default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
// //     }
// //   };
  
// //   const currencySymbol = currencySymbols[booking.currency || 'INR'] || '$';
// //   const isFeePaid = booking.paymentStatus === 'fee_paid' || booking.paymentStatus === 'paid';
// //   const canLeaveReview = booking.status === 'completed' && !booking.userFeedback;
// //   const canBookAgain = booking.status === 'completed' || booking.status === 'cancelled';

// //   return (
// //     <>
// //       <Card key={booking.id} className="shadow-lg overflow-hidden">
// //         <CardHeader className="bg-secondary/20 p-4 md:p-6">
// //           <div className="flex flex-col md:flex-row justify-between md:items-center gap-2">
// //             <CardTitle className="font-headline text-xl md:text-2xl">{booking.service?.title || booking.serviceTitle}</CardTitle>
// //             <Badge className={`text-xs px-3 py-1 ${getStatusColor(booking.status)}`}>{booking.status}</Badge>
// //           </div>
// //           <CardDescription className="text-sm mt-1">
// //             With: {booking.providerName}
// //             {booking.status === 'cancelled' && booking.cancelledBy && booking.cancelledAt && (
// //               <span className="block text-red-500 mt-1">
// //                 Cancelled by {booking.cancelledBy === 'user' ? 'You' : 'Provider'} on <FormattedDate date={booking.cancelledAt} />
// //               </span>
// //             )}
// //           </CardDescription>
// //         </CardHeader>
// //         <CardContent className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6">
// //           <div className="space-y-1">
// //             <p className="flex items-center text-sm"><CalendarDays className="h-4 w-4 mr-2 text-primary" /> Date: <FormattedDate date={booking.bookingDate} /></p>
// //             <p className="flex items-center text-sm"><Clock className="h-4 w-4 mr-2 text-primary" /> Time: {booking.timeSlot}</p>
// //             <p className="flex items-start text-sm"><MapPin className="h-4 w-4 mr-2 text-primary mt-0.5" /> Address: {booking.address.line1}, {booking.address.city}</p>
// //           </div>
// //           <div className="space-y-1">
// //             <p className="text-sm">Platform Fee: {isFeePaid ? `${currencySymbol}${booking.totalPrice.toFixed(2)}` : 'Pending'}</p>
// //             <p className="text-sm">Payment Status: <span className="font-medium capitalize">{booking.paymentStatus?.replace('_', ' ') || 'N/A'}</span></p>
// //             <p className="text-sm text-muted-foreground">Requested on: <FormattedDate date={booking.createdAt} /></p>
// //           </div>
// //           {booking.status === 'confirmed' && booking.serviceVerificationCode && (
// //             <div className="md:col-span-2 mt-2">
// //                 <div className="bg-primary/10 border-2 border-dashed border-primary/50 rounded-lg p-3 text-center">
// //                     <Label className="text-sm font-semibold text-primary-foreground/80 flex items-center justify-center mb-1"><KeyRound className="mr-2 h-4 w-4"/>Service Verification Code</Label>
// //                     <p className="text-3xl font-bold tracking-widest text-primary font-mono">{booking.serviceVerificationCode}</p>
// //                     <p className="text-xs text-muted-foreground mt-1 flex items-center justify-center gap-1"><Info className="h-3 w-3" />Share this with the provider upon arrival.</p>
// //                 </div>
// //             </div>
// //           )}
// //         </CardContent>
// //         <CardFooter className="bg-secondary/10 p-4 md:p-6 flex flex-col sm:flex-row justify-between items-center gap-3">
// //           <div className="w-full sm:w-auto">
// //             {booking.userFeedback ? (
// //               <RatingStars rating={booking.userFeedback.stars} size={20} />
// //             ) : canLeaveReview ? (
// //               <Button variant="outline" onClick={handleOpenReviewModal}>
// //                 <Star className="mr-2 h-4 w-4" /> Rate Service
// //               </Button>
// //             ) : null}
// //           </div>
// //           <div className="flex gap-2 w-full sm:w-auto">
// //             <Button variant="ghost" size="sm" className="w-full sm:w-auto">
// //               <MessageSquare className="mr-2 h-4 w-4" /> Contact Provider
// //             </Button>
// //             {(booking.status === 'confirmed' || booking.status === 'in-progress') && (
// // //                <AlertDialog>
// // //                   <AlertDialogTrigger asChild>
// // //                     <Button variant="destructive" size="sm" className="w-full sm:w-auto" disabled={isLoading}>Cancel Booking</Button>
// // //                   </AlertDialogTrigger>
// // //                   <AlertDialogContent>
// // //                     <AlertDialogHeader>
// // //                       <AlertDialogTitle>Confirm Cancellation</AlertDialogTitle>
// // //                       <AlertDialogDescription>
// // //                         A non-refundable cancellation fee of <span className="font-bold">{currencySymbol}{CUSTOMER_CANCELLATION_FEE}</span> is required. 
// // //                         A portion of this fee ({currencySymbol}{CANCELLATION_FEE_TO_PROVIDER}) will be paid to the provider for their time.
// // //                       </AlertDialogDescription>
// // //                     </AlertDialogHeader>
// // //                     <AlertDialogFooter>
// // //                       <AlertDialogCancel>Back</AlertDialogCancel>
// // //                       <AlertDialogAction onClick={handleCancellationPayment} disabled={isLoading}>
// // //                         {isLoading ? <Loader2 className="animate-spin" /> : `Pay & Cancel`}
// // //                       </AlertDialogAction>
// // //                     </AlertDialogFooter>
// // //                   </AlertDialogContent>
// // //                 </AlertDialog>
// // //             )}
// // //              {canBookAgain && (
// // //               <Link href={`/all-services/${booking.serviceId}/book`}>
// // //                 <Button variant="outline" size="sm" className="w-full sm:w-auto">
// // //                   <Repeat className="mr-2 h-4 w-4" /> Book Again
// // //                 </Button>
// // //               </Link>
// // //             )}
// // //           </div>
// // //         </CardFooter>
// // //       </Card>
      
// // //       <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
// // //         <DialogContent className="sm:max-w-[425px]">
// // //           <DialogHeader>
// // //             <DialogTitle className="font-headline">Rate "{booking.service?.title || booking.serviceTitle}"</DialogTitle>
// // //             <DialogDescription>
// // //               Share your experience with {booking.providerName}.
// // //             </DialogDescription>
// // //           </DialogHeader>
// // //           <div className="py-4 space-y-4">
// // //             <div>
// // //               <Label className="text-base mb-2 block text-center">Your Rating</Label>
// // //               <div className="flex justify-center">
// // //                 <RatingStars rating={rating} onRatingChange={setRating} interactive size={32} />
// // //               </div>
// // //             </div>
// // //             <div>
// // //               <Label htmlFor="reviewText" className="text-base">Your Review (Optional)</Label>
// // //               <Textarea
// // //                 id="reviewText"
// // //                 value={reviewText}
// // //                 onChange={(e) => setReviewText(e.target.value)}
// // //                 placeholder="Tell us more about your experience..."
// // //                 className="min-h-[100px]"
// // //               />
// // //             </div>
// // //           </div>
// // //           <DialogFooter>
// // //             <DialogClose asChild>
// // //                <Button type="button" variant="outline">Cancel</Button>
// // //             </DialogClose>
// // //             <Button type="button" onClick={handleSubmitReview} disabled={isLoading || rating === 0}>
// // //               {isLoading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
// // //               {isLoading ? "Submitting..." : "Submit Review"}
// // //             </Button>
// // //           </DialogFooter>
// // //         </DialogContent>
// // //       </Dialog>
// // //       {showInsufficientBalanceModal && (
// // //         <InsufficientBalanceModal onClose={() => setShowInsufficientBalanceModal(false)} requiredAmount={requiredAmount} />
// // //       )}
// // //     </>
// // //   );
// // // }




// // "use client";

// // import type { Booking } from '@/types';
// // import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

// // interface BookingCardProps {
// //     booking: Booking;
// // }

// /**
//  * A placeholder component for displaying basic booking information.
//  */
// }









"use client";

import { useState } from "react";
import type { Booking } from "@/types";
import { useAuth } from "@/context/auth-context";
import { cancelBookingAsUser } from "@/lib/actions/booking.actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarDays, Clock, Loader2, MessageSquare, Star, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { FormattedDate } from "./FormattedDate";
import { ChatModal } from "./chat-modal";
import InsufficientBalanceModal from "../ui/InsufficientBalanceModal";

interface BookingCardProps {
    booking: Booking;
}

// ✅ This is the corrected component that now returns JSX
export default function BookingCard({ booking: initialBooking }: BookingCardProps) {
    const { currentUser, refetchUser } = useAuth();
    const [booking, setBooking] = useState(initialBooking);
    const [isCancelling, setIsCancelling] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [insufficientBalance, setInsufficientBalance] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const { toast } = useToast();

    const handleCancelBooking = async () => {
        setIsCancelling(true);
        try {
            const result = await cancelBookingAsUser(booking.id, true); // Assuming fee is paid
            if (result.error) {
                setInsufficientBalance(true);
            } else {
                toast({ title: "Booking Cancelled", description: "Your booking has been successfully cancelled." });
                // Optimistically update the UI
                setBooking(prev => ({ ...prev, status: 'cancelled' }));
                refetchUser(); // Refresh user wallet balance
            }
        } catch (error) {
            toast({ title: "Error", description: (error as Error).message, variant: "destructive" });
        } finally {
            setIsCancelling(false);
            setShowCancelModal(false);
        }
    };

    const getStatusColor = (status: Booking['status']) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
            case 'confirmed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
            case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
            case 'in-progress': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
            case 'cancelled': case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
        }
    };
    
    // ✅ This return statement provides the actual UI for the component
    return (
        <>
            <Card className="w-full">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>{booking.serviceTitle}</CardTitle>
                            <CardDescription>with {booking.providerName}</CardDescription>
                        </div>
                        <Badge className={`capitalize ${getStatusColor(booking.status)}`}>{booking.status.replace('-', ' ')}</Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-2">
                    <p className="flex items-center text-sm"><CalendarDays className="mr-2 h-4 w-4" /> <FormattedDate date={booking.bookingDate} /></p>
                    <p className="flex items-center text-sm"><Clock className="mr-2 h-4 w-4" /> {booking.timeSlot.replace(/_/g, ' ')}</p>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Button variant="ghost" onClick={() => setIsChatOpen(true)}>
                        <MessageSquare className="mr-2 h-4 w-4" /> Contact Provider
                    </Button>
                    {booking.status === 'confirmed' && (
                        <AlertDialog open={showCancelModal} onOpenChange={setShowCancelModal}>
                            <AlertDialogTrigger asChild>
                                <Button variant="destructive" disabled={isCancelling}>
                                    {isCancelling ? <Loader2 className="animate-spin" /> : "Cancel"}
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        A cancellation fee may apply. This action cannot be undone.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Back</AlertDialogCancel>
                                    <AlertDialogAction onClick={handleCancelBooking}>Continue</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    )}
                     {booking.status === 'completed' && !booking.userFeedback && (
                        <Button variant="outline"><Star className="mr-2 h-4 w-4" /> Leave Review</Button>
                    )}
                </CardFooter>
            </Card>

            {/* Modals */}
            {currentUser && (
                <ChatModal
                    isOpen={isChatOpen}
                    onClose={() => setIsChatOpen(false)}
                    booking={booking}
                    otherUser={{ id: booking.providerId, name: booking.providerName, profileImage: booking.providerImage }}
                />
            )}
            <InsufficientBalanceModal
                isOpen={insufficientBalance}
                onClose={() => setInsufficientBalance(false)}
                requiredAmount={20} // Assuming a fixed cancellation fee for now
            />
        </>
    );
}