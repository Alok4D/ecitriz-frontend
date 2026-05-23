import ProfileSidebar from "./_components/ProfileSidebar";
import ProfileShell from "./_components/ProfileShell";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <ProfileShell sidebar={<ProfileSidebar />}>
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </div>
      </ProfileShell>
    </div>
  );
}
