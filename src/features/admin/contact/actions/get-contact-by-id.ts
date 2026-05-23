"use server";

import { cookies } from "next/headers";
import { ContactMessage } from "./get-contacts";

export type SingleContactResponse = {
  success: boolean;
  statusCode: number;
  message: string;
  data: ContactMessage;
};

export async function getContactById(id: string): Promise<SingleContactResponse | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  try {
    const res = await fetch(`${process.env.API_BASE_URL}/contact/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!res.ok) {
        return null; // Or throw
    }

    return await res.json();
  } catch (error) {
    console.error(`Error fetching contact ${id}:`, error);
    return null;
  }
}
