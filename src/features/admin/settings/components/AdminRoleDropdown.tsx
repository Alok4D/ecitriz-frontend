"use client";

import { useState } from "react";
import { ChevronDown, Loader2 } from "lucide-react";
import { useUpdateUserRoleMutation } from "@/lib/feature/Auth/authApi";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface AdminRoleDropdownProps {
  userId: string;
  currentRole: string;
}

const ROLE_OPTIONS = ["SUPERADMIN", "ADMIN", "USER", "TRAINER"];

export function AdminRoleDropdown({ userId, currentRole }: AdminRoleDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const [updateRole, { isLoading }] = useUpdateUserRoleMutation();

  const handleRoleChange = async (newRole: string) => {
    if (newRole === currentRole) {
      setIsOpen(false);
      return;
    }

    try {
      await updateRole({ userId, role: newRole }).unwrap();
      toast.success(`Role updated to ${newRole} successfully`);
      setIsOpen(false);
      router.refresh(); // Refresh the server component data
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update role");
    }
  };

  return (
    <div className={`relative inline-block text-left ${isOpen ? "z-50" : "z-10"}`}>
      <button
        type="button"
        disabled={isLoading}
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-3 py-1 bg-[#00244A] text-white rounded-md text-sm font-medium hover:bg-[#003a75] transition-colors disabled:opacity-70"
      >
        {isLoading ? (
          <Loader2 className="w-3 h-3 animate-spin" />
        ) : (
          <span className="capitalize">{currentRole.toLowerCase()}</span>
        )}
        <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-40 origin-top-right rounded-md bg-white shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none z-50 border border-gray-100">
            <div className="py-1">
              {ROLE_OPTIONS.map((role) => (
                <button
                  key={role}
                  onClick={() => handleRoleChange(role)}
                  className={`block w-full px-4 py-2 text-left text-sm hover:bg-gray-100 capitalize ${
                    currentRole === role ? "bg-gray-50 font-semibold text-[#00244A]" : "text-gray-700"
                  }`}
                >
                  {role.toLowerCase()}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
