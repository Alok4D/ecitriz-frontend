"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";

type UserProfilePillProps = {
    name?: string;
    avatarUrl?: string | null;
};

export default function UserProfilePill({ name, avatarUrl }: UserProfilePillProps) {
    const fallback = "/images/profile/default-avatar.png"; // add this asset, or use any fallback

    return (
        <Link
            href="/profile"
            className="flex items-center gap-4 rounded-xl bg-white px-4 py-1 hover:bg-gray-50 transition"
            aria-label="Open profile"
            title={name ?? "Profile"}
        >
            <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-full overflow-hidden">
                <img
                    src={avatarUrl || fallback}
                    alt={name ? `${name} avatar` : "User avatar"}
                    className="h-full w-full object-cover"
                />
            </span>

            {/* hamburger icon like screenshot */}
            {/* <span className="flex flex-col gap-1">
                <span className="h-[3px] w-9 rounded bg-gray-800" />
                <span className="h-[3px] w-9 rounded bg-gray-800" />
                <span className="h-[3px] w-9 rounded bg-gray-800" />
            </span> */}
        </Link>
    );
}
