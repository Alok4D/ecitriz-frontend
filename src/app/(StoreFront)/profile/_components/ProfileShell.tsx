import ProfileMobileTopbar from "./ProfileMobileTopbar";

export default function ProfileShell({
  sidebar,
  children,
}: {
  sidebar: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="w-full">
      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 border-b bg-white lg:hidden">
        <ProfileMobileTopbar sidebar={sidebar} />
      </div>

      {/* Main container */}
      <div className="mx-auto flex w-full max-w-[1200px] gap-6 px-4 py-6">
        {/* Sidebar (desktop only) */}
        <div className="hidden w-[260px] shrink-0 lg:block">{sidebar}</div>

        {/* Content */}
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
