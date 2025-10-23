
import apiClient from '../api';
import type { LoginData, SignupData, UserProfile } from '@/types';
// import { cookies } from 'next/headers';
// import { revalidatePath } from 'next/cache';
import Cookies from 'js-cookie';

// Single env flag to indicate production/HTTPS deployment (set to 'true' in prod)
const isProd = process.env.NEXT_PUBLIC_PRODUCTION === 'true';

const getAuthHeaders = () => {
    let token;
    if (typeof window === 'undefined') {
        // Server-side: use next/headers cookies()
        try {
            // Dynamically import to avoid breaking client bundle
            const { cookies } = require('next/headers');
            token = cookies().get('authToken')?.value;
        } catch (err) {
            token = undefined;
        }
    } else {
        // Client-side: use js-cookie
        token = Cookies.get('authToken');
    }
    if (!token) throw new Error('Not authorized, no token found');
    return { Authorization: `Bearer ${token}` };
};

export async function loginUser(loginData: LoginData) {
    try {
        const response = await apiClient.post('/users/login', loginData);
        if (response?.data?.token) {
            // Set cookie client-side for browser compatibility
                    Cookies.set('authToken', response.data.token, {
                        secure: isProd,
                        expires: 1, // 1 day
                        path: '/',
                        sameSite: isProd ? 'none' : 'lax',
                    });
            // Set cookie server-side for SSR compatibility
            if (typeof document === 'undefined' && typeof global !== 'undefined') {
                // Node.js environment (SSR)
                // Use Set-Cookie header if possible (framework dependent)
                if (response.headers && response.headers['set-cookie']) {
                    // Already set by backend
                } else if ((global as any).res && typeof (global as any).res.setHeader === 'function') {
                    // Ensure server-side Set-Cookie uses the same SameSite/Secure semantics as client
                    const sameSitePart = isProd ? 'SameSite=None; Secure' : 'SameSite=Lax';
                    (global as any).res.setHeader('Set-Cookie', `authToken=${response.data.token}; Path=/; HttpOnly; ${sameSitePart}; Max-Age=86400`);
                }
            }
        }
        return response.data;
    } catch (error: any) {
        console.log("Login error:", error);
        const errorMessage = error.response?.data?.message || 'Login failed.';
        throw new Error(errorMessage);
    }
}

export async function getUserProfile(): Promise<UserProfile> {
    try {
        // If running on the server, forward the auth token from next/headers
        let config = undefined;
        if (typeof window === 'undefined') {
            const headers = getAuthHeaders();
            config = { headers };
        }
        // Rely on HttpOnly cookie (client will send cookie via withCredentials).
        const response = await apiClient.get('/users/profile', config);
        return response.data;
    } catch (error: any) {
        throw new Error(error.response?.data?.message || 'Failed to fetch user profile.');
    }
}
/**
 * Registers a new user by calling the backend API.
 * @param signupData The user's registration details (name, email, password, mobile).
 * @returns The new user's profile and JWT token upon successful registration.
 * @throws An error with a specific message from the backend if signup fails.
 */
export async function signupUser(signupData: SignupData) {
  try {
    const response = await apiClient.post('/users/register', signupData);
    return response.data;
  } catch (error: any) {
    // Extract the specific error message from the backend's response if it exists.
    const errorMessage = error.response?.data?.message || 'A server error occurred during signup. Please try again later.';
    console.error("Signup Action Error:", errorMessage);
    throw new Error(errorMessage);
  }
}

/**
 * Logs in an existing user by calling the backend API.
 * @param loginData The user's login credentials (email, password).
 * @returns The user's profile and JWT token upon successful login.
 * @throws An error with a specific message from the backend if login fails.
 */


/**
 * Fetches the profile of the currently authenticated user.
 * This function relies on the `apiClient` to have the auth token.
 * @returns The user's profile.
 * @throws An error if the profile fetch fails.
 */

/**
 * Updates the profile of the currently authenticated user.
 * @param profileData The data to update.
 * @returns The updated user profile.
 * @throws An error if the update fails.
 */
export async function updateUserProfile(profileData: Partial<UserProfile>) {
    try {
        // Rely on HttpOnly cookie + withCredentials for auth
        const response = await apiClient.put('/users/profile', profileData);
    // revalidatePath('/profile');
    // revalidatePath('/dashboard');
        return response.data;
    } catch (error: any) {
        const errorMessage = error.response?.data?.message || 'Failed to update profile.';
        throw new Error(errorMessage);
    }
}

/**
 * Logs out the user. In a real-world application, this might also call a backend
 * endpoint to invalidate the token on the server side.
 * @returns A success object.
 */
export async function logoutUser() {
    console.log("User logged out from the frontend action.");
    try {
        // Ask the backend to clear the HttpOnly cookie (server must implement /users/logout)
        await apiClient.post('/users/logout');
    } catch (err) {
        // Ignore network errors; we'll still try to clear client cookie fallback
        console.warn('Backend logout failed or not available:', err);
    }

    // Remove any client-side cookie (non-HttpOnly) as a fallback.
    try {
        Cookies.remove('authToken', { path: '/' });
    } catch (e) {
        // fallback to setting expired cookie for the current domain
        try {
            // match attributes when clearing cookie
            const sameSitePart = isProd ? 'SameSite=None; Secure' : 'SameSite=Lax';
            document.cookie = `authToken=; Path=/; Max-Age=0; ${sameSitePart}`;
        } catch (e) {
            // ignore
        }
    }

    return { success: true, message: "Logged out successfully." };
}

/**
 * Placeholder function to handle a "forgot password" request.
 * In a real application, this would trigger an email to be sent to the user.
 * @param email The user's email address.
 * @returns A success object with a user-friendly message.
 */
export async function forgotPassword(email: string) {
    console.log(`Password reset requested for: ${email}`);
    // In a real app, you would call a backend endpoint:
    // const response = await apiClient.post('/users/forgot-password', { email });
    // return response.data;
    
    // For now, we simulate a successful response to prevent frontend errors.
    return { success: true, message: "If an account with that email exists, a password reset link has been sent." };
}