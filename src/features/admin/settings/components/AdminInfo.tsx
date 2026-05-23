import { ProfileForm } from "./ProfileForm";
import { PasswordForm } from "./PasswordForm";
import { getUserProfile } from "../actions/get-user-profile";

export default async function SettingsPage() {
  const userProfile = await getUserProfile();

  if (!userProfile) {
    return (
      <div className="bg-white rounded p-8 text-center">
        <p className="text-gray-500">Unable to load profile information. Please try logging in again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Profile Section */}
      <div className="bg-white rounded p-4">
        <ProfileForm initialData={userProfile} />
      </div>

      {/* Password Section */}
      <div className="bg-white rounded p-4">
        <PasswordForm />
      </div>
    </div>
  );
}
