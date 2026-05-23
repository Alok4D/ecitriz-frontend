"use server";

import { cookies } from "next/headers";

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  userType: "REGISTER" | "NON_REGISTER" | "EXPERT"; // Based on context, guessing values, will default to string
  userId: string | null;
  status: string;
  adminReply: string | null;
  phone: string | null;
  repliedBy: string | null;
  repliedAt: string | null;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
};

export type Meta = {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
};

export type ContactListResponse = {
  success: boolean;
  statusCode: number;
  message: string;
  data: ContactMessage[];
  meta: Meta;
};

export async function getContacts(searchParams: {
  page?: number;
  limit?: number;
  search?: string;
}): Promise<ContactListResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;
  
  const page = searchParams.page || 1;
  const limit = searchParams.limit || 10;
  const search = searchParams.search || "";

  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });
  
  if (search) {
    queryParams.append("searchTerm", search);
  }

  try {
    const res = await fetch(
      `${process.env.API_BASE_URL}/contact?${queryParams.toString()}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    if (!res.ok) {
       // Handle error properly? Return empty or throw? 
       // For now, let's try to return what we can or a default structure
       const errorData = await res.json().catch(() => ({}));
       return {
         success: false,
         statusCode: res.status,
         message: errorData.message || "Failed to fetch contacts",
         data: [],
         meta: { page: 1, limit: 10, total: 0, totalPage: 0 }
       };
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching contacts:", error);
    return {
      success: false,
      statusCode: 500,
      message: "Internal server error",
      data: [],
      meta: { page: 1, limit: 10, total: 0, totalPage: 0 },
    };
  }
}
