import { useLoginMutation } from "@/lib/feature/Auth/authApi";
import { useState } from "react";
import { toast } from "sonner";
import TechIllustration from "./TechIllustration";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setUser } from "@/lib/slice/Auth/authSlice";
import { jwtDecode } from "jwt-decode";
import { TUser } from "@/types";
import { setCookie } from "cookies-next";

// Step 1: Login Form
export default function LoginForm({ onForgotPassword }: { onForgotPassword: (email: string) => void }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [login, { isLoading }] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const payload = { email, password };
      const res = await login(payload).unwrap();

      const token = res?.data?.accessToken as string | undefined;
      if (!token) {
        toast.error("Token not found in login response!");
        return;
      }

      // ✅ store token where your baseApi reads it
      localStorage.setItem("token", token);

      // ✅ cookie for middleware/server
      setCookie("access_token", token);

      // ✅ optional decode (not used for role because role comes from /me)
      const decoded = jwtDecode<TUser>(token);
      dispatch(setUser({ user: decoded, accessToken: token }));

      // ✅ fetch me (to get role)
      const meRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/users/me`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
          credentials: "include",
        }
      );

      const meJson = await meRes.json();

      if (!meRes.ok) {
        toast.error(meJson?.message || "Failed to fetch profile!");
        return;
      }

      const me = meJson?.data;
      const role = String(me?.role || "").toUpperCase();

      toast.success("Login successful!");

      // ✅ redirect based on role
      if (role === "ADMIN") {
        router.replace("/dashboard");
      } else {
        router.replace("/");
      }
    } catch (error: unknown) {
      console.error("login error:", error);

      if (
        typeof error === "object" &&
        error !== null &&
        "data" in error &&
        typeof (error as { data?: { message?: string } }).data?.message === "string"
      ) {
        toast.error((error as { data?: { message?: string } }).data?.message);
      } else {
        toast.error("Invalid credentials!");
      }
    }
  };

  const handleForgotPassword = () => {
    if (!email) {
      toast.error("Please enter your email first");
      return;
    }
    onForgotPassword(email);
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

          <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Welcome Back
          </h1>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-11 px-4 bg-gray-50 border-gray-200 rounded-lg"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="h-11 px-4 pr-12 bg-gray-50 border-gray-200 rounded-lg"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300"
                />
                <Label htmlFor="remember" className="text-sm text-gray-600">
                  Remember me
                </Label>
              </div>

              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-sm text-blue-500 font-semibold hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Log In"}
            </Button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-6">
            Don't have an account?{" "}
            <Link href="/sign-up" className="text-blue-500 font-semibold hover:underline">
              Sign up!
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};