"use client";

import { useState } from "react";
import { toast } from "sonner";
import LoginForm from "./_components/LoginForm";
import ForgotPasswordOTP from "../forgot-password/page";
import { useSendResetOtpMutation } from "@/lib/feature/Auth/authApi";

export default function LoginFlow() {
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");

  const [sendResetOtp, { isLoading }] = useSendResetOtpMutation();

  const handleForgotPassword = async (userEmail: string) => {
    try {
      setEmail(userEmail);

      await sendResetOtp({ email: userEmail }).unwrap();

      toast.success("OTP sent to your email");
      setStep(2);
    } catch (error: any) {
      toast.error(
        error?.data?.message || "Failed to send OTP"
      );
    }
  };

  const handleOTPVerified = () => {
    toast.success("OTP verified successfully");
    // next step: reset password page / modal
  };

  const handleResendOTP = async () => {
    try {
      await sendResetOtp({ email }).unwrap();
      toast.success("OTP resent successfully");
    } catch (error: any) {
      toast.error("Failed to resend OTP");
    }
  };

  return (
    <>
      {step === 1 && (
        <LoginForm onForgotPassword={handleForgotPassword} />
      )}

      {step === 2 && (
        <ForgotPasswordOTP
          email={email}
          onNext={handleOTPVerified}
          onResend={handleResendOTP}
          isLoading={isLoading}
        />
      )}
    </>
  );
}
