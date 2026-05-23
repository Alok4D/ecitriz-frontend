"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  useRegisterMutation,
  useSendResetOtpMutation,
  useVerifySignupOtpMutation,
} from "@/lib/feature/Auth/authApi";

import { RoleSelection } from "./_components/RoleSelection";
import CreateAccount from "./_components/CreateAccount";
import OTPVerification from "./_components/OtpVerification";
import SignUpSuccess from "./_components/SignUpSuccess";
import PricingPlans from "./_components/PricingPlans";
import { TrainerCode } from "./_components/TrainerCodeEntry";
import { useRouter, useSearchParams } from "next/navigation";
import { useLoginMutation } from "@/lib/feature/Auth/authApi";
import { setCookie } from "cookies-next";
import { jwtDecode } from "jwt-decode";
import { useDispatch } from "react-redux";
import { setUser } from "@/lib/slice/Auth/authSlice";
import type { TUser } from "@/types";

export default function SignUpFlow() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const step = Number(searchParams.get("step") || 1);

  const setStep = (step: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("step", step.toString());
    router.push(`?${params.toString()}`);
  };

  const [userData, setUserData] = useState<any>({});

  const [sendResetOtp, { isLoading: sendingOtp }] =
    useSendResetOtpMutation();
  const [verifyOtp] = useVerifySignupOtpMutation();
  const [register, { isLoading: creating }] =
    useRegisterMutation();

  const dispatch = useDispatch();
  const [login] = useLoginMutation();

  // STEP 1
  const handleRoleSelection = (role: string) => {
    setUserData({ role });
    setStep(2);
  };

  // STEP 2
  const handleAccountCreation = async (data: any) => {
    try {
      setUserData((prev: any) => ({ ...prev, ...data }));

      const payload = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        password: data.password,
        role: data.role,
      };

      const res = await register(payload).unwrap();

      // 🔑 backend must return userId
      setUserData({ ...data, userId: res.data.id });

      toast.success("OTP sent to your email");
      setStep(3);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to send OTP");
    }
  };

  // STEP 3
  const handleOTPVerification = async (otpCode: string) => {
    try {
      await verifyOtp({
        userId: userData.userId,
        otpCode,
      }).unwrap();

      toast.success("Account verified successfully!");

      // ✅ AUTO LOGIN right after verification
      const loginRes = await login({
        email: userData.email,
        password: userData.password,
      }).unwrap();

      const token = loginRes?.data?.accessToken as string | undefined;
      if (!token) {
        toast.error("Token not found after verification");
        setStep(4);
        return;
      }

      // ✅ store token for RTK + middleware
      localStorage.setItem("token", token);
      setCookie("access_token", token);

      // ✅ sync redux auth
      const decoded = jwtDecode<TUser>(token);
      dispatch(setUser({ user: decoded, accessToken: token }));

      // ✅ fetch role (source of truth)
      const meRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/me`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        credentials: "include",
      });

      const meJson = await meRes.json();
      const role = String(meJson?.data?.role || "").toUpperCase();

      // ✅ Go next UI step, but user is already logged in
      setStep(4);

      // Optional: if you want instant redirect instead of going to step 4:
      // if (role === "ADMIN") router.replace("/dashboard");
      // else router.replace("/");

    } catch (error: any) {
      toast.error(error?.data?.message || "Invalid OTP");
    }
  };

  const handleResendOTP = async () => {
    try {
      await sendResetOtp({ email: userData.email }).unwrap();
      toast.success("OTP resent successfully");
    } catch {
      toast.error("Failed to resend OTP");
    }
  };

  // STEP 5
  const handlePricingSelection = (plan: string) => {
    setUserData((prev: any) => ({ ...prev, plan }));

    if (plan === "basic") {
      router.push("/");
    } else {
      setStep(6);
    }
  };

  // STEP 6
  const handleTrainerCodeSubmit = async () => {
    router.push("/");
  };

  return (
    <>
      {step === 1 && <RoleSelection onNext={handleRoleSelection} />}

      {step === 2 && (
        <CreateAccount
          role={userData.role}
          onNext={handleAccountCreation}
          onBack={() => setStep(1)}
          isLoading={sendingOtp}
        />
      )}

      {step === 3 && (
        <OTPVerification
          onNext={handleOTPVerification}
          onResend={handleResendOTP}
          isLoading={creating}
        />
      )}

      {step === 4 && <SignUpSuccess onContinue={() => setStep(5)} />}

      {step === 5 && (
        <PricingPlans onNext={handlePricingSelection} />
      )}

      {step === 6 && (
        <TrainerCode
          onSubmit={handleTrainerCodeSubmit}
          onSkip={() => router.push("/")}
        />
      )}
    </>
  );
}
