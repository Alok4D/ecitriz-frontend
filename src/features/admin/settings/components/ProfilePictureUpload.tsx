"use client";

import { Camera, Loader2, Upload, Trash2 } from "lucide-react";
import { useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useUploadProfilePhotoMutation } from "@/lib/feature/Auth/authApi";
import { toast } from "sonner";

type ProfilePictureUploadProps = {
  currentImage: string | null;
  onImageChange: (image: string | null) => void;
};

export function ProfilePictureUpload({
  currentImage,
  onImageChange,
}: ProfilePictureUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadPhoto, { isLoading }] = useUploadProfilePhotoMutation();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB");
        return;
      }

      try {
        const formData = new FormData();
        formData.append("profileImage", file);

        const response = await uploadPhoto(formData).unwrap();
        
        if (response.success && response.data?.image) {
          onImageChange(response.data.image);
          toast.success("Profile photo updated!");
        }
      } catch (error: any) {
        console.error("Upload failed:", error);
        toast.error(error?.data?.message || "Failed to upload photo");
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    }
  };

  const getInitials = () => "AD"; // Fallback initials for Admin

  return (
    <div className="flex flex-col sm:flex-row items-center gap-8">
      <div className="relative group">
        <div className="h-32 w-32 rounded-3xl overflow-hidden border-4 border-white bg-white shadow-xl relative transition-transform duration-300 group-hover:scale-105">
          {currentImage ? (
            <Image
              src={currentImage}
              alt="Profile"
              width={128}
              height={128}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-[#00244A] to-[#003a75] text-white font-bold text-3xl">
              {getInitials()}
            </div>
          )}
          
          {isLoading && (
            <div className="absolute inset-0 bg-[#00244A]/40 backdrop-blur-[2px] flex items-center justify-center">
              <Loader2 className="h-10 w-10 animate-spin text-white" />
            </div>
          )}

          <div 
            onClick={() => fileInputRef.current?.click()}
            className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center cursor-pointer"
          >
            <Camera className="w-8 h-8 text-white" />
          </div>
        </div>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          className="absolute -bottom-2 -right-2 h-10 w-10 rounded-xl bg-white text-[#00244A] border border-gray-100 flex items-center justify-center shadow-lg hover:bg-gray-50 transition-all duration-200 active:scale-90 disabled:opacity-50"
        >
          <Camera className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 text-center sm:text-left space-y-4">
        <div>
          <h3 className="text-lg font-bold text-[#00244A]">Profile Picture</h3>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">
            Upload a high-quality square image. <br className="hidden sm:block" />
            Supports JPG, PNG, or GIF. Max size 5MB.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
          <Button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            className="h-10 px-5 bg-[#00244A] hover:bg-[#003a75] text-white rounded-xl font-medium flex items-center gap-2 transition-all duration-200 shadow-md shadow-[#00244A]/10"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            Upload Image
          </Button>
          
          {currentImage && (
            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              onClick={() => onImageChange(null)}
              className="h-10 px-5 border-gray-200 text-red-600 hover:bg-red-50 hover:text-red-700 hover:border-red-200 rounded-xl font-medium flex items-center gap-2 transition-all duration-200"
            >
              <Trash2 className="h-4 w-4" />
              Remove
            </Button>
          )}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
