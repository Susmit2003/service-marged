import asyncHandler from 'express-async-handler';
import Booking from '../models/booking.model.js'; 
import Service from '../models/service.model.js';
import User from '../models/user.model.js';
import Transaction from '../models/transaction.model.js';
import { createNotification } from './notification.controller.js';
import crypto from 'crypto';
import { io, userSockets } from '../../server.js';

// --- Fee Constants ---
const PLATFORM_FEE_PERCENTAGE = 0.10; // 10%
const CANCELLATION_FEE = 20;
const CANCELLATION_FEE_TO_PROVIDER = 15;
const CANCELLATION_FEE_TO_PLATFORM = 5;


const emitBookingUpdate = (req, booking) => {
    if (req.io) {
        const userId = booking.user._id ? booking.user._id.toString() : booking.user.toString();
        const providerId = booking.provider.toString();
        // This log confirms the server is SENDING the signal.
        console.log(`[Socket Emit] >>> Sending 'bookingStatusChanged' to rooms: User=${userId}, Provider=${providerId}`);
        req.io.to(userId).emit('bookingStatusChanged');
        req.io.to(providerId).emit('bookingStatusChanged');
    } else {
        console.error("[Socket Emit] >>> ERROR: req.io is not available. Real-time update failed.");
    }
};

// --- ACCEPT BOOKING ---
export const acceptBooking = asyncHandler(async (req, res) => {
    const { bookingId } = req.params;
    const provider = await User.findById(req.user._id);

    if (!provider) {
        res.status(401);
        throw new Error('Provider not found.');
    }

    const booking = await Booking.findById(bookingId).populate('user service');

    if (!booking || booking.provider.toString() !== provider._id.toString() || booking.status !== 'pending') {
        res.status(400); 
        throw new Error('Invalid booking or action not allowed.');
    }

    // Fee and booking update logic...
    if (provider.monthlyFreeBookings > 0) {
        await User.findByIdAndUpdate(provider._id, { $inc: { monthlyFreeBookings: -1 } });
        booking.wasFreeAcceptance = true;
    } else {
        const platformFee = booking.totalPrice * PLATFORM_FEE_PERCENTAGE;
        if (provider.walletBalance < platformFee) {
            res.status(402);
            throw new Error(`Insufficient balance.`);
        }
        await User.findByIdAndUpdate(provider._id, { $inc: { walletBalance: -platformFee } });
        await Transaction.create({
            user: provider._id, type: 'booking_fee', amount: -platformFee,
            description: `Platform fee for booking #${bookingId.slice(-6)}`,
            relatedBooking: bookingId
        });
        booking.wasFreeAcceptance = false;
    }
    
    booking.status = 'confirmed';
    booking.serviceVerificationCode = crypto.randomInt(100000, 999999).toString();
    await booking.save();
    
    await createNotification(
        booking.user._id, 
        'Booking Confirmed!', 
        `Your booking for "${booking.service.title}" is confirmed.`, 
        'booking',
        { bookingId: booking._id.toString(), redirectUrl: '/dashboard/my-bookings' }
    );

    // ✅ Calling the real-time update function right after saving.
    emitBookingUpdate(req, booking);

    res.status(200).json(booking);
});
// --- CANCEL BOOKING (as User) ---
export const cancelBookingAsUser = asyncHandler(async (req, res) => {
    const { bookingId } = req.params;
    const user = req.user;
    
    const booking = await Booking.findById(bookingId).populate('provider service');
    if (!booking || booking.user.toString() !== user._id.toString() || booking.status !== 'confirmed') {
        res.status(400); throw new Error('Only confirmed bookings can be cancelled.');
    }

    // Cancellation fee logic remains the same...
    if (user.walletBalance < CANCELLATION_FEE) {
        return res.status(402).json({
            message: `Insufficient balance. You need ₹${CANCELLATION_FEE} to cancel.`,
        });
    }

    await User.findByIdAndUpdate(user._id, { $inc: { walletBalance: -CANCELLATION_FEE } });
    await Transaction.create({
        user: user._id, type: 'cancellation_fee_debit', amount: -CANCELLATION_FEE,
        description: `Cancellation fee for booking #${bookingId.slice(-6)}`,
        relatedBooking: bookingId, currency: user.currency,
    });
    
    await User.findByIdAndUpdate(booking.provider._id, { $inc: { walletBalance: CANCELLATION_FEE_TO_PROVIDER } });
    await Transaction.create({
        user: booking.provider._id, type: 'cancellation_fee_credit', amount: CANCELLATION_FEE_TO_PROVIDER,
        description: `Penalty fee from cancelled booking #${bookingId.slice(-6)}`,
        relatedBooking: bookingId, currency: booking.provider.currency,
    });
    
    if (booking.wasFreeAcceptance === true) {
        await User.findByIdAndUpdate(booking.provider._id, { $inc: { monthlyFreeBookings: 1 } });
    } else {
        const platformFeeToRefund = booking.totalPrice * PLATFORM_FEE_PERCENTAGE;
        await User.findByIdAndUpdate(booking.provider._id, { $inc: { walletBalance: platformFeeToRefund } });
        await Transaction.create({
            user: booking.provider._id, type: 'refund', amount: platformFeeToRefund,
            description: `Platform fee refund for cancelled booking #${bookingId.slice(-6)}`,
            relatedBooking: bookingId, currency: booking.provider.currency,
        });
    }
    
    booking.status = 'cancelled';
    booking.cancelledBy = 'user';
    booking.cancelledAt = new Date();
    await booking.save();
    
    await createNotification(
        booking.provider._id, 
        'Booking Cancelled', 
        `${user.name} cancelled their booking for "${booking.service.title}".`, 
        'booking',
        { bookingId: booking._id.toString(), redirectUrl: '/dashboard/provider-schedule' }
    );

    // 🚀 START CHANGE 3: Emit real-time update
    emitBookingUpdate(req, booking);
    // 🚀 END CHANGE 3

    res.status(200).json({ message: "Booking cancelled successfully." });
});

// --- DECLINE BOOKING (as Provider) ---
export const declineBooking = asyncHandler(async (req, res) => {
    const { bookingId } = req.params;
    const { reason } = req.body;
    const booking = await Booking.findById(bookingId).populate('service');
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    if (booking.status !== 'pending') return res.status(400).json({ error: 'Only pending bookings can be declined' });
    // Use 'rejected' to match schema
    booking.status = 'rejected';
    if (reason) booking.providerNotes = `Rejected: ${reason}`;
    await booking.save();
    // Notify user
    await createNotification(
        booking.user,
        'Booking Rejected',
        `Your booking for "${booking.service.title}" was rejected.`,
        'booking',
        { bookingId: booking._id.toString(), redirectUrl: `/dashboard/my-bookings/${booking._id}` }
    );
    // Emit real-time event
    emitBookingUpdate(req, booking);
    // req.io?.to(booking.user.toString()).emit('bookingUpdated', { bookingId, newStatus: 'rejected', updatedBooking: booking });
    // req.io?.to(booking.provider.toString()).emit('bookingUpdated', { bookingId, newStatus: 'rejected', updatedBooking: booking });
    res.json({ message: 'Booking rejected', booking });
});


// 🚀 START CHANGE 5: Consolidated start service logic into a new `startBooking` function
// --- START BOOKING (as Provider) ---
export const startBooking = asyncHandler(async (req, res) => {
    const { bookingId } = req.params;
    const booking = await Booking.findById(bookingId).populate('user service');
    if (!booking) {
        res.status(404); throw new Error('Booking not found');
    }
    if (booking.provider.toString() !== req.user._id.toString()) {
        res.status(403); throw new Error('Not authorized for this booking.');
    }
    if (booking.status !== 'confirmed') {
        res.status(400); throw new Error('Booking must be confirmed to start.');
    }
    booking.status = 'in-progress';
    await booking.save();
    await createNotification(
        booking.user._id,
        'Service Started',
        `Your service "${booking.service.title}" is now in progress.`,
        'booking',
        { bookingId: booking._id.toString(), redirectUrl: '/dashboard/my-bookings' }
    );
    emitBookingUpdate(req, booking);
    res.json({ message: 'Booking started', booking });
});
// 🚀 END CHANGE 5


// 🚀 START CHANGE 6: Consolidated complete service logic into a new `completeBooking` function
// --- COMPLETE BOOKING (as Provider) ---
export const completeBooking = asyncHandler(async (req, res) => {
    const { bookingId } = req.params;
    
    const booking = await Booking.findById(bookingId).populate('user service');
    
    // Security Check 1: Is this your booking to manage?
    if (!booking || booking.provider.toString() !== req.user._id.toString()) {
        res.status(403); 
        throw new Error('Not authorized for this booking.');
    }
    
    // Security Check 2: Is the booking in the correct state?
    if (booking.status !== 'in-progress') {
        res.status(400); 
        throw new Error('Service must be in progress to be completed.');
    }

    // All checks passed, update the booking
    booking.status = 'completed';
    await booking.save();

    // Increment the total number of bookings for the service
    await Service.findByIdAndUpdate(booking.service._id, { $inc: { totalBookings: 1 } });

    // Send a push notification to the user
    await createNotification(
        booking.user._id, 
        'Service Completed!', 
        `Your service for "${booking.service.title}" is complete. Please leave a review.`, 
        'review',
        { bookingId: booking._id.toString(), redirectUrl: '/dashboard/my-bookings' }
    );

    // 🚀 FIX: Add this line to send the real-time signal to both the user and provider
    emitBookingUpdate(req, booking);

    res.json(booking);
});
// 🚀 END CHANGE 6


// --- CREATE BOOKING ---
// This function does not need a real-time update because the provider is already notified.
export const createBooking = asyncHandler(async (req, res) => {
    const { serviceId, bookingDate, timeSlot, address, totalPrice, currency } = req.body;
    const user = req.user;

    if (!address || !address.line1 || !address.city || !address.pinCode) {
        res.status(400);
        throw new Error("A complete address is required to create a booking.");
    }

    const service = await Service.findById(serviceId);
    if (!service) { 
        res.status(404); 
        throw new Error('Service not found'); 
    }
    
    const booking = await Booking.create({
        user: user._id,
        service: serviceId,
        provider: service.providerId,
        bookingDate,
        timeSlot,
        totalPrice,
        currency,
        address,
    });

    // This sends the push notification
    await createNotification(
        service.providerId,
        'New Booking Request',
        `${user.name} has requested your service: "${service.title}".`,
        'booking',
        { 
            bookingId: booking._id.toString(),
            redirectUrl: '/dashboard/provider-schedule'
        } 
    );

    // 🚀 FIX: Add this line to send the real-time signal to the provider's UI
    emitBookingUpdate(req, booking);

    res.status(201).json(booking);
});




















// --- Constants ---

const PROVIDER_PLATFORM_FEE_PERCENTAGE = 0.10;


/**
 * @desc    Get bookings for the logged-in user
 * @route   GET /api/bookings/user
 * @access  Private
 */
export const getUserBookings = asyncHandler(async (req, res) => {
    const bookings = await Booking.find({ user: req.user._id })
        .populate('service', 'title images')
        .populate('provider', 'name profileImage') 
        .populate('provider', 'name')
        .sort({ createdAt: -1 });

    const transformedBookings = bookings.map(b => ({
        id: b._id,
        serviceId: b.service?._id,
        serviceTitle: b.service?.title,
        serviceImages: b.service?.images,
        providerId: b.provider?._id,
        providerName: b.provider?.name,
        providerImage: b.provider?.profileImage,
        userId: b.user, 
        bookedByUserName: req.user.name,
        bookingDate: b.bookingDate,
        timeSlot: b.timeSlot,
        status: b.status,
        totalPrice: b.totalPrice,
        address: b.address,
        currency: b.currency,
        paymentStatus: b.paymentStatus,
        serviceVerificationCode: b.serviceVerificationCode,
        userFeedback: b.userFeedback,
        providerFeedback: b.providerFeedback,
        cancelledBy: b.cancelledBy,
        cancelledAt: b.cancelledAt,
        createdAt: b.createdAt
    }));
    
    res.json(transformedBookings);
});

/**
 * @desc    Get bookings for the logged-in provider
 * @route   GET /api/bookings/provider
 * @access  Private
 */
export const getProviderBookings = asyncHandler(async (req, res) => {
    const bookings = await Booking.find({ provider: req.user._id })
        .populate('service', 'title')
        .populate('user', 'name')
        .populate('user', 'name profileImage')
        .sort({ createdAt: -1 });

    const transformedBookings = bookings.map(b => ({
         id: b._id,
        serviceId: b.service?._id,
        serviceTitle: b.service?.title,
        providerId: b.provider, // <-- ADD PROVIDER ID
        providerName: req.user.name, // The current user is the provider
        providerImage: req.user.profileImage,
        userId: b.user?._id, // <-- ADD USER ID
        bookedByUserName: b.user?.name,
        bookedByUserImage: b.user?.profileImage, // <-- ADD USER IMAGE
        bookingDate: b.bookingDate,
        timeSlot: b.timeSlot,
        status: b.status,
        totalPrice: b.totalPrice,
        address: b.address,
        currency: b.currency,
        paymentStatus: b.paymentStatus,
        serviceVerificationCode: b.serviceVerificationCode,
        userFeedback: b.userFeedback,
        providerFeedback: b.providerFeedback,
        cancelledBy: b.cancelledBy,
        cancelledAt: b.cancelledAt,
        createdAt: b.createdAt
    }));

    res.json(transformedBookings);
});

/**
 * @desc    Get unavailable slots for a service on a given date
 * @route   GET /api/bookings/unavailable-slots
 * @access  Public
 */
export const getUnavailableSlots = asyncHandler(async (req, res) => {
    const { serviceId, date } = req.query;
    if (!serviceId || !date) {
        res.status(400);
        throw new Error('Service ID and date are required');
    }

    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 1);

    const bookings = await Booking.find({
        service: serviceId,
        bookingDate: { $gte: startDate, $lt: endDate },
        status: { $in: ['pending', 'confirmed', 'in-progress', 'completed'] }
    });

    const unavailableSlots = bookings.map(booking => booking.timeSlot);
    res.json(unavailableSlots);
});








/**
 * @desc    Provider marks a service as incomplete
 * @route   PUT /api/bookings/:bookingId/incomplete
 * @access  Private (Provider)
 */
export const markAsIncomplete = asyncHandler(async (req, res) => {
    const { bookingId } = req.params;
    const { reason } = req.body;

    const booking = await Booking.findById(bookingId).populate('user').populate('service', 'title');
    if (!booking) {
        res.status(404); throw new Error('Booking not found');
    }
    if (booking.provider.toString() !== req.user._id.toString()) {
        res.status(403); throw new Error('Not authorized');
    }
    if (booking.status !== 'in-progress') {
        res.status(400); throw new Error('Only in-progress services can be marked as incomplete.');
    }

    booking.status = 'incompleted';
    booking.incompletedAt = new Date();
    booking.providerNotes = `Marked incomplete: ${reason || 'No reason provided.'}`;
    const updatedBooking = await booking.save();

    await createNotification(
        booking.user._id, 
        'Service Incomplete', 
        `Your service "${booking.service.title}" was marked as incomplete by the provider.`, 
        'booking'
    );

    res.json(updatedBooking);
});

/**
 * @desc    Provider adds feedback for a user after a completed service
 * @route   POST /api/bookings/:bookingId/provider-feedback
 * @access  Private (Provider)
 */
export const addProviderFeedback = asyncHandler(async (req, res) => {
    const { bookingId } = req.params;
    const { rating, reviewText } = req.body;
    
    if (!rating || rating < 1 || rating > 5) {
        res.status(400); throw new Error('A rating between 1 and 5 is required.');
    }

    const booking = await Booking.findById(bookingId).populate('user').populate('service', 'title');
    if (!booking) {
        res.status(404); throw new Error('Booking not found');
    }
    if (booking.provider.toString() !== req.user._id.toString()) {
        res.status(403); throw new Error('Not authorized to leave feedback on this booking.');
    }
    if (booking.status !== 'completed') {
        res.status(400); throw new Error('Feedback can only be left for completed bookings.');
    }
    if (booking.providerFeedback && booking.providerFeedback.stars) {
        res.status(400); throw new Error('You have already left feedback for this booking.');
    }

    booking.providerFeedback = { stars: rating, text: reviewText || '' };
    const updatedBooking = await booking.save();

    await createNotification(
        booking.user._id, 
        'New Feedback Received', 
        `${req.user.name} left you feedback for the service "${booking.service.title}".`, 
        'review'
    );

    res.json(updatedBooking);
});












export const verifyAndStartService = asyncHandler(async (req, res) => {
    const { bookingId } = req.params;
    const { verificationCode } = req.body;
    
    const booking = await Booking.findById(bookingId);
    if (!booking || booking.provider.toString() !== req.user._id.toString()) {
        res.status(403); throw new Error('Not authorized for this booking.');
    }
    if (booking.status !== 'confirmed') {
        res.status(400); throw new Error('Service must be confirmed to start.');
    }
    if (booking.serviceVerificationCode !== verificationCode) {
        res.status(400); throw new Error('Invalid verification code.');
    }

    booking.status = 'in-progress';
    const updatedBooking = await booking.save();

    await createNotification(booking.user, 'Service Started', `Your service "${booking.serviceTitle}" is now in progress.`, 'booking');

    res.json(updatedBooking);
});

// --- THIS IS THE FIX (Part 2) ---
// This function now correctly handles completing a service that is 'in-progress'.
export const completeService = asyncHandler(async (req, res) => {
    const { bookingId } = req.params;
    
    const booking = await Booking.findById(bookingId);
    if (!booking || booking.provider.toString() !== req.user._id.toString()) {
        res.status(403); throw new Error('Not authorized for this booking.');
    }
    // It now correctly checks for the 'in-progress' status.
    if (booking.status !== 'in-progress') {
        res.status(400); throw new Error('Service must be in progress to be completed.');
    }

    booking.status = 'completed';
    const updatedBooking = await booking.save();

    // Increment the total number of bookings for the service
    await Service.findByIdAndUpdate(booking.service, { $inc: { totalBookings: 1 } });

    await createNotification(booking.user, 'Service Completed!', `Your service is complete. Please leave a review.`, 'review');

    res.json(updatedBooking);
});




