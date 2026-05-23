"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import TechIllustration from "../login/_components/TechIllustration";
import ResetPasswordForm from "./_components/ResetPasswordForm";
import PasswordResetSuccess from "./_components/PasswordResetSuccess";

// Step 2: Forgot Password - OTP Verification
export default function ForgotPasswordOTP({ email, onNext, onResend, isLoading }: {
    email: string;
    onNext: () => void;
    onResend: () => void;
    isLoading: boolean;
}) {
    const [step, setStep] = useState(2);
    const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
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

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        setError("");

        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleSubmit = async () => {
        const otpValue = otp.join("");
        if (otpValue.length !== 6) {
            setError("*Wrong verification code*");
            return;
        }

        try {
            // Verify OTP
            const response = await fetch("/api/verify-reset-otp", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, otp: otpValue })
            });

            // if (response.ok) {
            //     toast.success("OTP verified!");
            if (response) {
                toast.success("OTP verified!");
                // onNext();
                setStep(3);
            } else {
                setError("*Wrong verification code*");
            }

        } catch (error) {
            toast.error("Failed to verify OTP");
            // onNext();
            setStep(3);
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    };

    const handlePasswordReset = () => {
        setStep(4);
    };

    if (step === 3) {
        return (
            <ResetPasswordForm
                email={email}
                onNext={() => setStep(4)}
            />
        );
    }

    if (step === 4) {
        return (
            <PasswordResetSuccess
                onContinue={() => (window.location.href = "/login")}
            />
        );
    }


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
                        Enter 6-Digit code sent to your gmail
                    </h1>

                    <div className="flex justify-center gap-3 mb-2">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => { inputRefs.current[index] = el }}

                                type="text"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                className={`w-12 h-14 text-center text-xl font-semibold border-2 rounded-lg focus:outline-none ${error
                                    ? "border-orange-500 bg-orange-50"
                                    : "border-gray-200 focus:border-orange-500"
                                    }`}
                            />
                        ))}
                    </div>

                    {error && (
                        <p className="text-red-500 text-sm text-center mb-6">{error}</p>
                    )}

                    <Button
                        onClick={handleSubmit}
                        className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl mb-4"
                    >
                        Reset OTP
                    </Button>
                </div>
            </div>
        </div>
    );
};