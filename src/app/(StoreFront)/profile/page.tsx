import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default async function ProfilePage() {
  const cookieStore = await cookies(); // ✅ await
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    redirect("/login");
  }

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/users/me`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    redirect("/login");
  }

  const json = await res.json();
  const role = String(json?.data?.role || "").toUpperCase();

  // ✅ ROLE-BASED REDIRECT
  if (role === "TRAINER") {
    redirect("/profile/trainee");
  }

  if (role === "USER") {
    redirect("/profile/instructor");
  }

  // ADMIN / SUPERADMIN
  redirect("/dashboard");
}
