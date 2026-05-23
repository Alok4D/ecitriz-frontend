"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import SearchField from "@/features/table/components/SearchField";

export function UserFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleRoleChange = (role: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("role", role);
    params.set("page", "1"); // Reset to first page on filter change
    router.push(`${pathname}?${params.toString()}`);
  };

  const currentRole = searchParams.get("role") || "USER";

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <h1 className="text-[32px] font-medium text-dark-800">User List</h1>

      <div className="flex items-center gap-4">
        {/* Role Filter */}
        <select
          value={currentRole}
          onChange={(e) => handleRoleChange(e.target.value)}
          className="h-10 rounded-md border border-gray-200 bg-white px-4 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="USER">User</option>
          <option value="TRAINER">Trainer</option>
          <option value="ADMIN">Admin</option>
          <option value="SUPERADMIN">Super Admin</option>
        </select>

        {/* Search */}
        <SearchField 
          placeholder="Search by name or email..."
          initialValue={searchParams.get("q") || ""}
        />
      </div>
    </div>
  );
}
