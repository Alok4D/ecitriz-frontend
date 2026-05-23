"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Upload, Eye, EyeOff, Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  useGetMyProfileQuery,
  useUpdateMyProfileMutation,
  useUploadMyProfilePhotoMutation,
} from "@/lib/feature/User/userApi";

import { useChangePasswordMutation } from "@/lib/feature/Auth/authApi";

function formatMemberSince(dateStr?: string) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
}

export default function ProfileSettingsPage() {
  const fileRef = useRef<HTMLInputElement | null>(null);

  const { data: meData, isLoading: meLoading, isError, refetch } = useGetMyProfileQuery();
  const me = (meData as any)?.data ?? meData;

  const [updateMyProfile, { isLoading: savingProfile }] = useUpdateMyProfileMutation();
  const [uploadMyProfilePhoto, { isLoading: uploadingPhoto }] = useUploadMyProfilePhotoMutation();
  const [changePassword, { isLoading: savingPassword }] = useChangePasswordMutation();

  // UI state
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);

  // profile form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");

  // image state
  const [image, setImage] = useState<string | null>(null);
  const [localPreview, setLocalPreview] = useState<string | null>(null);

  // password form state
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const memberSince = useMemo(() => formatMemberSince(me?.createdAt), [me?.createdAt]);

  useEffect(() => {
    if (!me) return;
    setFirstName(me.firstName || "");
    setLastName(me.lastName || "");
    setEmail(me.email || "");
    setPhone(me.phone || "");
    setBio(me.bio || "");
    setImage(me.image || null);
  }, [me]);

  const profileDirty =
    firstName !== (me?.firstName || "") ||
    lastName !== (me?.lastName || "") ||
    phone !== (me?.phone || "") ||
    bio !== (me?.bio || "");

  const handleCancelProfile = () => {
    setFirstName(me?.firstName || "");
    setLastName(me?.lastName || "");
    setPhone(me?.phone || "");
    setBio(me?.bio || "");
    toast.message("Changes reverted");
  };

  const handleSaveProfile = async () => {
    try {
      await updateMyProfile({
        firstName,
        lastName,
        phone,
        bio,
      }).unwrap();

      toast.success("Profile updated successfully!");
      refetch();
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update profile");
    }
  };

  const handleCancelPassword = () => {
    setOldPassword("");
    setNewPassword("");
    toast.message("Password form cleared");
  };

  const handleSavePassword = async () => {
    if (!oldPassword || !newPassword) {
      toast.error("Please enter both old and new password");
      return;
    }
    try {
      const res = await changePassword({ oldPassword, newPassword }).unwrap();
      if (res?.success === false) {
        toast.error(res?.message || "Failed to change password");
        return;
      }
      toast.success(res?.message || "Password changed successfully!");
      setOldPassword("");
      setNewPassword("");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to change password");
    }
  };

  // ✅ Photo upload integration
  const handleSelectPhoto = () => fileRef.current?.click();

  const handlePhotoChange = async (file?: File) => {
    if (!file) return;

    // preview
    const previewUrl = URL.createObjectURL(file);
    setImage(previewUrl);

    try {
      const formData = new FormData();

      // ✅ IMPORTANT: must match multer field name
      formData.append("profileImage", file);

      const res = await uploadMyProfilePhoto(formData).unwrap();

      toast.success(res?.message || "Profile photo updated!");

      // optional: refresh profile data
      // refetch();
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to upload photo");
    }
  };

  if (meLoading) {
    return (
      <div className="rounded-xl border bg-white p-8 text-center text-sm text-muted-foreground">
        Loading profile...
      </div>
    );
  }

  if (isError || !me) {
    return (
      <div className="rounded-xl border bg-white p-8 text-center">
        <p className="text-gray-500">Unable to load profile information. Please try logging in again.</p>
      </div>
    );
  }

  const avatarSrc =
    localPreview ||
    image ||
    "/images/profile/default-avatar.png";

  return (
    <div className="space-y-10">
      {/* ===================== PERSONAL INFO ===================== */}
      <Card className="rounded-xl border bg-white shadow-none">
        <CardContent className="p-0">
          <div className="px-8 pt-4">
            <h2 className="text-2xl font-semibold text-gray-900">Personal Info</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Upload your photo and personal info here
            </p>
          </div>

          <div className="mx-8 mt-4 h-[2px] w-auto bg-orange-500" />

          <div className="px-8 pt-8">
            <div className="grid items-center gap-6 lg:grid-cols-[220px_1fr]">
              <div className="space-y-2">
                <p className="text-base font-medium text-gray-900">Your Photo</p>
                <p className="text-sm text-muted-foreground">
                  This photo will be displayed on your profile
                </p>
              </div>

              <div className="flex items-center justify-between gap-6 lg:justify-end">
                <input
                  ref={fileRef}
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) => handlePhotoChange(e.target.files?.[0])}
                />

                <Button
                  type="button"
                  onClick={handleSelectPhoto}
                  disabled={uploadingPhoto}
                  className="h-10 gap-2 bg-orange-500 px-4 hover:bg-orange-600"
                >
                  {uploadingPhoto ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                  {uploadingPhoto ? "Uploading..." : "Upload Photo"}
                </Button>

                <div className="relative h-24 w-24 overflow-hidden rounded-full bg-gray-100 ring-2 ring-orange-100">
                  <Image src={avatarSrc} alt="Profile" fill className="object-cover" />
                </div>
              </div>
            </div>
          </div>

          {/* Form table */}
          <div className="mt-8 px-8 pb-8">
            <div className="rounded-lg border">
              <div className="grid gap-4 border-b p-6 lg:grid-cols-[160px_1fr] lg:items-center">
                <p className="text-sm font-medium text-gray-800">Name</p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 text-xs text-muted-foreground">First Name</p>
                    <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} className="h-11" />
                  </div>

                  <div>
                    <p className="mb-2 text-xs text-muted-foreground">Last Name</p>
                    <Input value={lastName} onChange={(e) => setLastName(e.target.value)} className="h-11" />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 border-b p-6 lg:grid-cols-[160px_1fr] lg:items-center">
                <p className="text-sm font-medium text-gray-800">Email</p>
                <Input value={email} readOnly className="h-11 bg-gray-50" />
              </div>

              <div className="grid gap-4 border-b p-6 lg:grid-cols-[160px_1fr] lg:items-center">
                <p className="text-sm font-medium text-gray-800">Phone</p>
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="h-11" />
              </div>

              <div className="grid gap-4 border-b p-6 lg:grid-cols-[160px_1fr] lg:items-start">
                <p className="text-sm font-medium text-gray-800">Bio</p>
                <Textarea value={bio} onChange={(e) => setBio(e.target.value)} className="min-h-[120px]" />
              </div>

              <div className="grid gap-4 p-6 lg:grid-cols-[160px_1fr] lg:items-center">
                <p className="text-sm font-medium text-gray-800">Member Since</p>
                <div className="relative">
                  <Input value={memberSince} readOnly className="h-11 pr-10 bg-gray-50" />
                  <Lock className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-4">
              <Button
                variant="outline"
                className="h-11 w-28"
                onClick={handleCancelProfile}
                disabled={savingProfile || !profileDirty}
              >
                Cancel
              </Button>

              <Button
                className="h-11 w-36 bg-orange-500 hover:bg-orange-600"
                onClick={handleSaveProfile}
                disabled={savingProfile || !profileDirty}
              >
                {savingProfile ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving
                  </span>
                ) : (
                  "Save Changes"
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ===================== CHANGE PASSWORD ===================== */}
      <div className="grid gap-6 rounded-xl border bg-white p-6 shadow-none sm:p-8 lg:grid-cols-[220px_1fr] lg:items-start">
        <h3 className="text-2xl font-semibold text-gray-900">Change Password</h3>

        <Card>
          <CardContent className="p-0">
            <div className="p-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="mb-2 text-sm font-medium text-gray-800">Old Password</p>
                  <div className="relative">
                    <Input
                      type={showOld ? "text" : "password"}
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      placeholder="********"
                      className="h-11 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowOld((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      {showOld ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium text-gray-800">New Password</p>
                  <div className="relative">
                    <Input
                      type={showNew ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="********"
                      className="h-11 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-4">
                <Button variant="outline" className="h-11 w-28" onClick={handleCancelPassword} disabled={savingPassword}>
                  Cancel
                </Button>

                <Button
                  className="h-11 w-36 bg-orange-500 hover:bg-orange-600"
                  onClick={handleSavePassword}
                  disabled={savingPassword}
                >
                  {savingPassword ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Saving
                    </span>
                  ) : (
                    "Save Changes"
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
