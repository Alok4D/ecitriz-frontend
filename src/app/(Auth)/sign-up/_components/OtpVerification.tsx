import { useEffect, useRef, useState } from "react";
import TechIllustration from "./TechIllustration";
import { Button } from "@/components/ui/button";


interface OTPVerificationProps {
  onNext: (otpCode: string) => void;
  onResend: (userId: string) => void;
  isLoading: boolean;
}

// Step 3: OTP Verification
export default function OTPVerification({ onNext, onResend, isLoading }: OTPVerificationProps) {
  const [otpCodeInput, setOtpCodeInput] = useState<string[]>(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(90);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  
  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;

    const newOtpCode = [...otpCodeInput];
    newOtpCode[index] = value;
    setOtpCodeInput(newOtpCode);
    setError("");

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otpCodeInput[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = () => {
    const otpValue = otpCodeInput.join("");
    if (otpValue.length !== 6) {
      setError("*Wrong verification code*");
      return;
    }
    // Verify OTP logic here
    onNext(otpValue);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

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

          <h1 className="text-3xl font-bold text-center text-gray-900 mb-4">
            Enter 6-Digit code sent to your Gmail
          </h1>

          <p className="text-center text-gray-600 text-sm mb-2">
            Enter the 4-digit verification code sent to you email.
          </p>
          <p className="text-center text-gray-600 text-sm mb-8">
            This code will expired in <span className="text-blue-500 font-semibold">{formatTime(timer)}</span>
          </p>

          <div className="flex justify-center gap-3 mb-4">
            {otpCodeInput.map((digit, index) => (
              <input
                key={index}
                ref={(el) => { inputRefs.current[index] = el; }}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-14 text-center text-xl font-semibold border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none"
              />
            ))}
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center mb-4">{error}</p>
          )}

          <Button
            onClick={handleSubmit}
            className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl mb-4"
          >
            Submit {isLoading ? "..." : ""}
          </Button>

          <button
            // onClick={onResend}
            className="text-blue-500 font-semibold text-sm hover:underline text-center"
          >
            Resend Code
          </button>
        </div>
      </div>
    </div>
  );
};