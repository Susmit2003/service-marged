// 'use server';

// import { revalidatePath } from 'next/cache';
// import apiClient from '@/lib/api'; // Use the default import for apiClient
// import type { UserProfile } from '@/types';

// // Fetches all users with a 'pending' provider status
// export async function getPendingProviders(): Promise<UserProfile[]> {
//     try {
//         const response = await apiClient.get<UserProfile[]>('/admin/providers/pending');
//         return response.data;
//     } catch (error) {
//         console.error("Failed to fetch pending providers:", error);
//         return [];
//     }
// }

// // Fetches all users with an 'approved' provider status
// export async function getApprovedProviders(): Promise<UserProfile[]> {
//     try {
//         const response = await apiClient.get<UserProfile[]>('/admin/providers/approved');
//         return response.data;
//     } catch (error) {
//         console.error("Failed to fetch approved providers:", error);
//         return [];
//     }
// }

// // Approves a user's request to become a provider
// export async function approveProvider(userId: string) {
//     try {
//         await apiClient.patch(`/admin/providers/${userId}/approve`, {});
//         revalidatePath('/admin/provider-requests');
//     } catch (error: any) {
//         throw new Error(error.message || "Failed to approve provider.");
//     }
// }

// // Deletes a user
// export async function deleteUser(userId: string) {
//     try {
//         await apiClient.delete(`/admin/users/${userId}`);
//         revalidatePath('/admin/manage-providers');
//         revalidatePath('/admin/provider-requests');
//     } catch (error: any) {
//         throw new Error(error.message || "Failed to delete user.");
//     }
// }






'use server';

import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import apiClient from '@/lib/api';
import type { UserProfile } from '@/types';

// ✅ Fetch all users with a 'pending' provider status
export async function getPendingProviders(): Promise<UserProfile[]> {
  try {
    const cookieHeader = cookies().toString();
    const response = await apiClient.get<UserProfile[]>('/admin/providers/pending', {
      headers: { Cookie: cookieHeader },
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch pending providers:", error);
    return [];
  }
}

// ✅ Fetch all users with an 'approved' provider status
export async function getApprovedProviders(): Promise<UserProfile[]> {
  try {
    const cookieHeader = cookies().toString();
    const response = await apiClient.get<UserProfile[]>('/admin/providers/approved', {
      headers: { Cookie: cookieHeader },
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch approved providers:", error);
    return [];
  }
}

// ✅ Approve a user's request to become a provider
export async function approveProvider(userId: string) {
  try {
    const cookieHeader = cookies().toString();
    await apiClient.patch(`/admin/providers/${userId}/approve`, {}, {
      headers: { Cookie: cookieHeader },
      withCredentials: true,
    });
    revalidatePath('/admin/provider-requests');
  } catch (error: any) {
    throw new Error(error.message || "Failed to approve provider.");
  }
}

// ✅ Delete a user
export async function deleteUser(userId: string) {
  try {
    const cookieHeader = cookies().toString();
    await apiClient.delete(`/admin/users/${userId}`, {
      headers: { Cookie: cookieHeader },
      withCredentials: true,
    });
    revalidatePath('/admin/manage-providers');
    revalidatePath('/admin/provider-requests');
  } catch (error: any) {
    throw new Error(error.message || "Failed to delete user.");
  }
}
