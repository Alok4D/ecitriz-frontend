"use client";

import Link from "next/link";
import Profile from "../../components/Profile";
import { useGetMeUserQuery } from "@/lib/feature/Auth/authApi";

export default function DashboardHeader() {

  const { data: userData, isLoading } = useGetMeUserQuery({});
  console.log("userData", userData);
  
  const user = userData?.data;
  const fullName = user ? `${user.firstName} ${user.lastName}` : "User";
  const role = user?.role || "Admin";
  const image = user?.image || "https://i.pravatar.cc/300?img=12";

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-linear-to-r from-[#F86502] to-[#EEF6FF]  h-16">
      <Link
        href={"/"}
        className="font-medium md:text-lg lg:text-xl cursor-pointer"
      >
        <h2 className="text-[#FFFFFF] font-medium text-[18px]">{fullName}</h2>
      </Link>
      <Profile
        name={isLoading ? "Loading..." : fullName}
        role={role}
        imageUrl={image}
      />
    </div>
  );
}
