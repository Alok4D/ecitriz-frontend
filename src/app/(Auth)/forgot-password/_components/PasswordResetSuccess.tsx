import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import TechIllustration from "../../login/_components/TechIllustration";

// Step 4: Password Reset Success
export default function PasswordResetSuccess({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl flex bg-white rounded-2xl shadow-2xl overflow-hidden">
        <TechIllustration />
        
        <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center items-center">
          <div className="flex items-center justify-center gap-3 mb-12">
            <div className="w-11 h-11 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>

            </div>
            <span className="text-2xl font-semibold text-gray-900">Logoipsum</span>
          </div>

          <div className="w-32 h-32 bg-orange-500 rounded-full flex items-center justify-center mb-8">
            <Check size={64} className="text-white" strokeWidth={3} />
          </div>

          <h1 className="text-3xl font-bold text-center text-gray-900 mb-4">
            Password Reset Successful
          </h1>

          <p className="text-center text-gray-600 mb-8">
            Your password has been updated
          </p>

          <Button
            onClick={onContinue}
            className="w-full max-w-sm h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};