import { cookies } from "next/headers";
import { UserProfile } from "../types";

export async function getUserProfile(): Promise<UserProfile | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
      console.warn("No access token found in cookies");
      return null;
    }

    const response = await fetch(`${process.env.API_BASE_URL}/users/me`, {
      headers: { 
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Failed to fetch user profile:", errorData);
      return null;
    }

    const result = await response.json();
    const user = result.data;

    if (!user) return null;

    return {
      id: user.id || user._id,
      fullName: `${user.firstName} ${user.lastName}`,
      email: user.email,
      location: user.location || "N/A",
      phoneNumber: user.phone || "N/A",
      profilePicture: user.image || null,
    };
  } catch (error) {
    console.error("Error in getUserProfile action:", error);
    return null;
  }
}
