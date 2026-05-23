"use client";

import { Button } from "@/components/ui/button";
import { LucideLogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { useLogoutMutation } from "@/lib/feature/Auth/authApi";
import { logout } from "@/lib/slice/Auth/authSlice";
import { toast } from "sonner";
import { deleteCookie } from "cookies-next";

export default function DashboardFooter() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [logoutApi, { isLoading }] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutApi({}).unwrap();
      dispatch(logout());
      
      // Remove cookies if any
      deleteCookie("access_token");
      deleteCookie("refreshToken");

      toast.success("Logged out successfully");
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
      // Even if API fails, we should clear local state and redirect
      dispatch(logout());
      deleteCookie("access_token");
      deleteCookie("refreshToken");
      router.push("/");
    }
  };

  return (
    <div className="py-12 flex flex-col gap-4 justify-start w-full">
      <Button
        onClick={handleLogout}
        className="bg-[#EEF6FF]"
        variant="ghost"
        size="lg"
        disabled={isLoading}
      >
        <LucideLogOut className="mr-2 h-4 w-4" />
        {isLoading ? "Logging out..." : "Logout"}
      </Button>
    </div>
  );
}
