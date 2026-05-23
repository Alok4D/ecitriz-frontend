"use client";

import { ChevronDown, AlertCircle, Search } from "lucide-react";
import { useState } from "react";
import UserCards, { BookOrder } from "@/features/admin/dashboard/user-management/usercards/UserCards";
import { UserData } from "../../_action";
import { useUpdateUserRoleMutation, useUpdateUserStatusMutation } from "@/lib/feature/Auth/authApi";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export function UserDetailsContent({ user }: { user: UserData & { accountWith: string } }) {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState(user.role);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [selectedBook, setSelectedBook] = useState<BookOrder | null>(null);
  const [showSuspendModal, setShowSuspendModal] = useState(false);

  const [updateRole, { isLoading: isUpdatingRole }] = useUpdateUserRoleMutation();
  const [updateStatus, { isLoading: isUpdatingStatus }] = useUpdateUserStatusMutation();

  const roleOptions: string[] = ["SUPERADMIN", "ADMIN", "USER", "TRAINER"];

  const handleRoleChange = async (newRole: string) => {
    try {
      await updateRole({ userId: user.id, role: newRole }).unwrap();
      setSelectedRole(newRole);
      setShowRoleDropdown(false);
      toast.success("User role updated successfully");
      router.refresh();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update user role");
    }
  };

  const handleStatusToggle = async () => {
    try {
      const newStatus = user.status === "BLOCKED" ? "ACTIVE" : "BLOCKED";
      await updateStatus({ id: user.id, status: newStatus }).unwrap();
      setShowSuspendModal(false);
      toast.success(`User ${newStatus === "ACTIVE" ? "activated" : "suspended"} successfully`);
      router.refresh();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update user status");
    }
  };

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("All projects");

  const dropdownOptions = [
    "All projects",
    "Active projects",
    "Completed projects",
    "Archived projects",
  ];

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
    setIsDropdownOpen(false);
  };

  return (
    <>
      <div className="min-h-screen sm:py-6 lg:py-8">
        <div className=" space-y-8">
          <div className="bg-white rounded-xl shadow-xs p-6">
            <div className="mb-6">
              <h1 className="text-[32px] font-medium text-dark-800 mb-2">
                User Details
              </h1>
              <p className="text-base text-[#61758A]">
                See The full Info On A User
              </p>
            </div>

            <div className="border-t-2 border-[#99A6B8] pt-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center">
                <span className="text-gray-900 font-normal w-full sm:w-32 mb-1 sm:mb-0">
                  User Name:
                </span>
                <span className="text-gray-900">{user.firstName} {user.lastName}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center">
                <span className="text-gray-900 font-normal w-full sm:w-32 mb-1 sm:mb-0">
                  Email:
                </span>
                <span className="text-gray-900">{user.email}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center">
                <span className="text-gray-900 font-normal w-full sm:w-32 mb-1 sm:mb-0">
                  Status:
                </span>
                <span className={`font-medium ${user.status === 'ACTIVE' ? 'text-green-600' : 'text-red-600'}`}>
                  {user.status}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center">
                <span className="text-gray-900 font-normal w-full sm:w-32 mb-1 sm:mb-0">
                  Account Type:
                </span>
                <span className="text-gray-900 capitalize">{user.accountWith.toLowerCase()}</span>
              </div>
            </div>

            <div className="border-t border-gray-200 mt-14 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <span className="text-dark-800 font-normal text-xl">
                  Change Role:
                </span>
                <div className="relative">
                  <button
                    type="button"
                    disabled={isUpdatingRole}
                    onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                    className="px-6 py-2 bg-[#00244A] text-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#00244A] flex items-center gap-2 justify-between min-w-[140px] disabled:opacity-70"
                  >
                    {isUpdatingRole ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <span className="capitalize">{selectedRole.toLowerCase()}</span>
                    )}
                    <ChevronDown className="w-4 h-4" />
                  </button>

                  {showRoleDropdown && (
                    <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden">
                      {roleOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          disabled={isUpdatingRole}
                          onClick={() => handleRoleChange(option)}
                          className="w-full px-4 py-2.5 text-left hover:bg-gray-50 text-gray-700 capitalize disabled:opacity-50"
                        >
                          {option.toLowerCase()}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={() => setShowSuspendModal(true)}
                className={`px-6 py-2 text-white rounded-md transition-colors font-normal ${
                  user.status === 'BLOCKED' ? 'bg-green-600 hover:bg-green-700' : 'bg-[#E63946] hover:bg-red-700'
                }`}
              >
                {user.status === 'BLOCKED' ? 'Activate User' : 'Suspend User'}
              </button>
            </div>
          </div>

          <div className="bg-gray-50 py-6 px-1">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h1 className="text-3xl font-semibold text-gray-900">
                  All Project (0)
                </h1>
                <p className="text-gray-500 mt-1">
                  See information about user's ongoing projects
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-colors"
                  >
                    {selectedOption}
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${
                        isDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                      {dropdownOptions.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => handleOptionSelect(option)}
                          className={`w-full text-left px-4 py-2.5 hover:bg-gray-50 transition-colors ${
                            index === 0 ? "rounded-t-lg" : ""
                          } ${
                            index === dropdownOptions.length - 1
                              ? "rounded-b-lg"
                              : ""
                          } ${
                            selectedOption === option
                              ? "bg-orange-50 text-orange-600"
                              : "text-gray-700"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search"
                    className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
            {/* UserCards might need migration or update if it uses mock data internally */}
            <UserCards setSelectedBook={setSelectedBook} />
          </div>
        </div>
      </div>

      {showSuspendModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-xs">
          <div className="w-full max-w-xs rounded-xl bg-white p-6 shadow-xl">
            <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full ${user.status === 'BLOCKED' ? 'bg-green-100' : 'bg-red-100'}`}>
              <AlertCircle className={`h-6 w-6 ${user.status === 'BLOCKED' ? 'text-green-500' : 'text-red-500'}`} />
            </div>

            <h2 className="mb-6 text-center text-lg font-semibold text-gray-900">
              Are you sure you want to {user.status === 'BLOCKED' ? 'activate' : 'suspend'} this User?
            </h2>

            <div className="flex gap-3">
              <button
                disabled={isUpdatingStatus}
                onClick={() => {
                  setShowSuspendModal(false);
                  handleStatusToggle();
                }}
                className={`flex-1 rounded-md border px-4 py-2 text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                  user.status === 'BLOCKED' 
                    ? 'border-green-300 text-green-700 hover:bg-green-50 hover:border-green-600' 
                    : 'border-gray-300 text-gray-700 hover:bg-red-50 hover:text-red-800 hover:border-red-600'
                } disabled:opacity-50`}
              >
                {isUpdatingStatus && <Loader2 className="w-3 h-3 animate-spin" />}
                {user.status === 'BLOCKED' ? 'Activate' : 'Suspend'}
              </button>

              <button
                onClick={() => setShowSuspendModal(false)}
                className="flex-1 rounded-md bg-[#00244A] px-4 py-2 text-sm font-medium text-white hover:bg-[#001a36]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
