"use server";

import { cookies } from "next/headers";

export type SuspendedUserData = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

export type SuspendedUsersResponse = {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    meta: {
      total: number;
      page: number;
      totalPage: number;
      limit: number;
    };
    data: SuspendedUserData[];
  };
};

export async function getSuspendedUsers(params: { page?: number; limit?: number; searchTerm?: string } = {}) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
      return { success: false, message: "No access token found" };
    }

    const { page = 1, limit = 10, searchTerm = "" } = params;
    
    // Construct URL with query parameters
    const url = new URL(`${process.env.API_BASE_URL}/users/suspended-user`);
    url.searchParams.append("page", page.toString());
    url.searchParams.append("limit", limit.toString());
    if (searchTerm) {
      url.searchParams.append("search", searchTerm);
    }

    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      const errorData = await response.json();
      return { success: false, message: errorData.message || "Failed to fetch suspended users" };
    }

    const result: SuspendedUsersResponse = await response.json();
    return result;
  } catch (error) {
    console.error("Error fetching suspended users:", error);
    return { success: false, message: "An unexpected error occurred" };
  }
}
