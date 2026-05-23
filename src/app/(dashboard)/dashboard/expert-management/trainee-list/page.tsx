/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
export const dynamic = "force-dynamic";

const TraineeList = () => {

  const [currentPage, setCurrentPage] = useState(1);
  const [filterType, setFilterType] = useState("all");
  const itemsPerPage = 11;

  // Dummy trainee data
  const trainees = Array.from({ length: 23 }, (_, i) => ({
    id: i + 1,
    name: "Al Muntakim",
    email: "null@gmail.com",
    subscriptionType: i % 3 === 0 ? "Pro" : i % 3 === 1 ? "Basic" : "Premium",
    joinedOn: "12 Oct 2025",
    submittedProject: 23,
    image:
      i === 0
        ? "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&h=150&fit=crop"
        : i === 1
        ? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop"
        : "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
  }));

  // Filter trainees based on subscription type
  const filteredTrainees =
    filterType === "all"
      ? trainees
      : trainees.filter(
          (trainee) => trainee.subscriptionType.toLowerCase() === filterType
        );

  const totalPages = Math.ceil(filteredTrainees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTrainees = filteredTrainees.slice(startIndex, endIndex);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleFilterChange = (type) => {
    setFilterType(type);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage, "...", totalPages);
      }
    }
    return pages;
  };

  return (
    <div className=" bg-gray-50 lg:p-6 p-2">
      <div className="w-full mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Trainee List ({trainees.length})
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                See all the Trainee details
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* Filter Dropdown */}
              <div className="relative">
                <select
                  value={filterType}
                  onChange={(e) => handleFilterChange(e.target.value)}
                  className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white cursor-pointer"
                >
                  <option value="all">All Types</option>
                  <option value="pro">Pro</option>
                  <option value="basic">Basic</option>
                  <option value="premium">Premium</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search"
                  className="pl-9 pr-4 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Trainee Cards */}
        <div className="space-y-4">
          {currentTrainees.map((trainee) => (
            <div
              key={trainee.id}
              className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4">
                <img
                  src={trainee.image}
                  alt={trainee.name}
                  className="w-24 h-24 rounded object-cover"
                />
                <div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">
                    Name: {trainee.name}
                  </h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>
                      Email:{" "}
                      <span className="text-gray-900">{trainee.email}</span>
                    </p>
                    <p>
                      Subscription Type:{" "}
                      <span className="text-gray-900">
                        {trainee.subscriptionType}
                      </span>
                    </p>
                    <p>
                      Joined On:{" "}
                      <span className="text-gray-900">{trainee.joinedOn}</span>
                    </p>
                    <p>
                      Submitted Project:{" "}
                      <span className="text-gray-900">
                        {trainee.submittedProject}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              <button className="px-5 py-2 bg-orange-500 text-white text-sm font-medium rounded hover:bg-orange-600 transition-colors">
                View Profile
              </button>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-6 flex items-center justify-between text-sm">
          <div className="text-gray-600">
            Showing <span className="font-medium">{startIndex + 1}</span> -{" "}
            <span className="font-medium">
              {Math.min(endIndex, filteredTrainees.length)}
            </span>{" "}
            out of{" "}
            <span className="font-medium">{filteredTrainees.length}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-2 py-1 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {getPageNumbers().map((page, index) => (
              <button
                key={index}
                onClick={() => typeof page === "number" && goToPage(page)}
                disabled={page === "..."}
                className={`w-8 h-8 flex items-center justify-center rounded ${
                  page === currentPage
                    ? "bg-orange-500 text-white font-medium"
                    : page === "..."
                    ? "text-gray-400 cursor-default"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-2 py-1 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TraineeList;
