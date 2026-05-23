"use server";

import { cookies } from "next/headers";

export type AdminUserData = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  image: string | null;
  role: string;
  status: string;
  isVerified: boolean;
  isEmailVerified: boolean;
  profileCompleted: boolean;
  profileView: number;
  createdAt: string;
  updatedAt: string;
  passwordChangedAt: string | null;
};

export type AdminsResponse = {
  success: boolean;
  statusCode: number;
  message: string;
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPage: number;
  };
  data: AdminUserData[];
};

export async function getAdmins(params: { page?: number; limit?: number } = {}) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
      return { success: false, message: "No access token found" };
    }

    const { page = 1, limit = 10 } = params;
    
    // Construct URL with query parameters
    const url = new URL(`${process.env.API_BASE_URL}/users/admins`);
    url.searchParams.append("page", page.toString());
    url.searchParams.append("limit", limit.toString());

    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      const errorData = await response.json();
      return { success: false, message: errorData.message || "Failed to fetch admins" };
    }

    const result: AdminsResponse = await response.json();
    return result;
  } catch (error) {
    console.error("Error fetching admins:", error);
    return { success: false, message: "An unexpected error occurred" };
  }
}
