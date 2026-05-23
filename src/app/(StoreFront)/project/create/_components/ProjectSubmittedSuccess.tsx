"use client";
import React from "react";
import { Button } from "@/components/ui/button";

// Step 12: Project Submitted Success
export const ProjectSubmittedSuccess: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-12 text-center">
        <div className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-green-500">
              <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-orange-500 mb-4">
          Project Submitted Sucessful
        </h1>

        <p className="text-gray-600 mb-8">
          Our team will contact you shortly to begin your setup. We typically respond within 24 hours.
        </p>

        <Button
          onClick={() => window.location.href = "/projects"}
          className="px-12 h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg"
        >
          View My Project
        </Button>
      </div>
    </div>
  );
};