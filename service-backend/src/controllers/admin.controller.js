import asyncHandler from 'express-async-handler';
import User from '../models/user.model.js';

// GET all users with a pending provider request
const getPendingProviders = asyncHandler(async (req, res) => {
    const users = await User.find({ providerStatus: 'pending' }).select('-password');
    res.json(users);
});

// GET all users who are approved providers
const getApprovedProviders = asyncHandler(async (req, res) => {
    const users = await User.find({ providerStatus: 'approved' }).select('-password');
    res.json(users);
});

// Approve a user's request to become a provider
const approveProvider = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (user) {
        user.providerStatus = 'approved';
        const updatedUser = await user.save();
        res.json(updatedUser);
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// Delete a user (works for any user, including providers)
const deleteUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (user) {
        await user.deleteOne();
        // You might also want to delete all services created by this user
        // await Service.deleteMany({ providerId: user._id });
        res.json({ message: 'User removed successfully' });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

export {
    getPendingProviders,
    getApprovedProviders,
    approveProvider,
    deleteUser,
};