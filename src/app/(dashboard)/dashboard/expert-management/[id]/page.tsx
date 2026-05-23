"use client";

export const dynamic = "force-dynamic";
import { ChevronDown, AlertCircle, Search } from "lucide-react";
import { useState } from "react";

import UserCards, { BookOrder }  from "@/features/admin/dashboard/user-management/usercards/UserCards";
import Link from "next/link";

export default function UserDetailsPage() {
  const [selectedRole, setSelectedRole] = useState("User");
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [selectedBook, setSelectedBook] = useState<BookOrder | null>(null);
  const [showSuspendModal, setShowSuspendModal] = useState(false);

  const roleOptions: string[] = [
    "Everyone",
    "New User",
    "One Year Old User",
    "2 Year Old User",
    "User",
  ];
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
                Expert Details
              </h1>
              <p className="text-base text-[#61758A]">
                See The full Info On A User
              </p>
            </div>

           <div className="border-t-2 border-[#99A6B8] pt-6 space-y-5">
  {/* Expert Name */}
  <div className="flex items-start gap-6">
    <span className="text-gray-900 font-medium w-48">
      Expert Name:
    </span>
    <span className="text-gray-900">
      Al Muntakim
    </span>
  </div>

  {/* Email */}
  <div className="flex items-start gap-6">
    <span className="text-gray-900 font-medium w-48">
      Email:
    </span>
    <span className="text-gray-900">
      lebronjames003@gmail.com
    </span>
  </div>

  {/* Experience */}
  <div className="flex items-start gap-6">
    <span className="text-gray-900 font-medium w-48">
      Experience:
    </span>
    <span className="text-gray-900">
      5 Years
    </span>
  </div>

  {/* Bio */}
  <div className="flex items-start gap-6">
    <span className="text-gray-900 font-medium w-48">
      Bio:
    </span>
    <div className="border rounded-lg p-4 text-gray-700 max-w-2xl">
      Mr. Tomato has helped hundreds of clients achieve their goals through
      customized programs, practical guidance, and motivational support.
      Passionate about [specialization], they focus on measurable progress
      and sustainable results.
    </div>
  </div>

  {/* Total Trainee */}
  <div className="flex items-center gap-6">
    <span className="text-gray-900 font-medium w-48">
      Total Trainee:
    </span>
    <span className="text-gray-900">23</span>

   <Link href="/dashboard/expert-management/trainee-list">
    <button className="ml-4 rounded-md bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600">
      View Trainee List
    </button>
   </Link>
  </div>

  {/* Total Submitted Projects */}
  <div className="flex items-start gap-6">
    <span className="text-gray-900 font-medium w-48">
      Total Submitted Projects:
    </span>
    <span className="text-gray-900">
      56
    </span>
  </div>

  {/* His Own Project */}
  <div className="flex items-start gap-6">
    <span className="text-gray-900 font-medium w-48">
      His Own project:
    </span>
    <span className="text-gray-900">
      12
    </span>
  </div>

  {/* Member Since */}
  <div className="flex items-start gap-6">
    <span className="text-gray-900 font-medium w-48">
      Member Since:
    </span>
    <span className="text-gray-900">
      15 July 2025
    </span>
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
                    onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                    className="px-6 py-2 bg-[#00244A] text-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#00244A] flex items-center gap-2 justify-between"
                  >
                    <span>{selectedRole}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>

                  {showRoleDropdown && (
                    <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg">
                      {roleOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setSelectedRole(option);
                            setShowRoleDropdown(false);
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-gray-50 text-gray-700 first:rounded-t-lg last:rounded-b-lg"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={() => setShowSuspendModal(true)}
                className="px-6 py-2 bg-[#E63946] hover:bg-[#E63946] text-white rounded-md transition-colors font-normal"
              >
                Suspend User
              </button>
            </div>
          </div>

          <div className="bg-gray-50 py-6 px-1">
            <div className="flex items-center justify-between mb-5">
              {/* Left Section */}
              <div>
                <h1 className="text-3xl font-semibold text-gray-900">
                  All Project (12)
                </h1>
                <p className="text-gray-500 mt-1">
                  See information about your ongoing
                </p>
              </div>

              {/* Right Section */}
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

                  {/* Dropdown Menu */}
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

                {/* Search bar */}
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
            <UserCards setSelectedBook={setSelectedBook} />
          </div>
        </div>
      </div>

      {/* modal */}
      {showSuspendModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-xs">
          <div className="w-full max-w-xs rounded-xl bg-white p-6 shadow-xl">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
              <AlertCircle className="h-6 w-6 text-red-500" />
            </div>

            <h2 className="mb-6 text-center text-lg font-semibold text-gray-900">
              Are you sure you want to suspend this User?
            </h2>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowSuspendModal(false);
                }}
                className="flex-1 rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-red-800 hover:border hover:border-red-600 hover:font-bold
                "
              >
                Suspend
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
