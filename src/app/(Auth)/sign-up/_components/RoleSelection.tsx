import { useState } from "react";
import TechIllustration from "./TechIllustration";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Step 1: Role Selection
export const RoleSelection: React.FC<{ onNext: (role: string) => void }> = ({ onNext }) => {
  const [selectedRole, setSelectedRole] = useState<"SUPERADMIN" | "ADMIN" | "USER" | "TRAINER" | "EXPERT">("USER");

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl flex bg-white rounded-2xl shadow-2xl overflow-hidden">
        <TechIllustration />

        <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-11 h-11 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="text-2xl font-semibold text-gray-900">Logoipsum</span>
          </div>

          <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Select Your Role
          </h1>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div
              onClick={() => setSelectedRole("USER")}
              className={`border-3 rounded-2xl p-8 cursor-pointer transition-all text-center ${selectedRole === "USER"
                  ? "border-orange-500 bg-orange-50 shadow-lg"
                  : "border-gray-200 bg-white hover:border-orange-300"
                }`}
            >
              <div className="flex justify-center mb-3">
                <div className="w-9 h-9 rounded-full bg-orange-500 border-2 border-white flex items-center justify-center z-30">
                  <span className="text-xs">👨</span>
                </div>
                <div className="w-9 h-9 rounded-full bg-green-600 border-2 border-white flex items-center justify-center -ml-3 z-20">
                  <span className="text-xs">A</span>
                </div>
                <div className="w-9 h-9 rounded-full bg-gray-500 border-2 border-white flex items-center justify-center -ml-3 z-10">
                  <span className="text-xs">I</span>
                </div>
              </div>
              <p className="text-gray-700 font-semibold">User</p>
            </div>

            <div
              onClick={() => setSelectedRole("TRAINER")}
              className={`border-3 rounded-2xl p-8 cursor-pointer transition-all text-center ${selectedRole === "TRAINER"
                  ? "border-orange-500 bg-orange-50 shadow-lg"
                  : "border-gray-200 bg-white hover:border-orange-300"
                }`}
            >
              <div className="flex justify-center mb-3">
                <div className="w-9 h-9 rounded-full bg-orange-500 border-2 border-white flex items-center justify-center z-30">
                  <span className="text-xs">👨</span>
                </div>
                <div className="w-9 h-9 rounded-full bg-green-600 border-2 border-white flex items-center justify-center -ml-3 z-20">
                  <span className="text-xs">A</span>
                </div>
                <div className="w-9 h-9 rounded-full bg-gray-500 border-2 border-white flex items-center justify-center -ml-3 z-10">
                  <span className="text-xs">I</span>
                </div>
              </div>
              <p className="text-gray-700 font-semibold">Expert</p>
            </div>
          </div>

          <Button
            onClick={() => onNext(selectedRole)}
            className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl"
          >
            Sign Up
          </Button>

          <p className="text-center text-sm text-gray-600 mt-6">
            If you already have an account please?{" "}
            <Link href="/login" className="text-blue-500 font-semibold hover:underline">
              Log in!
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};