"use server";

import { cookies } from "next/headers";

export type UserData = {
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
  referralCount: number;
  createdAt: string;
  updatedAt: string;
};

export type UsersResponse = {
  success: boolean;
  statusCode: number;
  message: string;
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPage: number;
  };
  data: UserData[];
};

export async function getAllUsers(params: { 
  page?: number; 
  limit?: number; 
  searchTerm?: string;
  role?: string;
} = {}) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
      return { success: false, message: "No access token found" };
    }

    const { page = 1, limit = 10, searchTerm = "", role = "USER" } = params;
    
    const url = new URL(`${process.env.API_BASE_URL}/users/all`);
    url.searchParams.append("page", page.toString());
    url.searchParams.append("limit", limit.toString());
    if (searchTerm) {
      url.searchParams.append("search", searchTerm);
    }
    if (role) {
      url.searchParams.append("role", role);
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
      return { success: false, message: errorData.message || "Failed to fetch users" };
    }

    const result: UsersResponse = await response.json();
    return result;
  } catch (error) {
    console.error("Error fetching all users:", error);
  }
}

export type SingleUserResponse = {
  success: boolean;
  statusCode: number;
  message: string;
  data: UserData & {
    accountWith: string;
  };
};

export async function getUserById(id: string) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
      return { success: false, message: "No access token found" };
    }

    const response = await fetch(`${process.env.API_BASE_URL}/users/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      const errorData = await response.json();
      return { success: false, message: errorData.message || "Failed to fetch user profile" };
    }

    const result: SingleUserResponse = await response.json();
    return result;
  } catch (error) {
    console.error("Error fetching user by id:", error);
    return { success: false, message: "An unexpected error occurred" };
  }
}
