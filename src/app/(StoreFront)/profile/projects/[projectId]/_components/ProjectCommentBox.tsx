"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";

interface ProjectCommentBoxProps {
    defaultComment?: string;
    onViewAgain?: () => void;
    onEditComment?: () => void;
    className?: string;
}

export default function ProjectCommentBox({
    defaultComment = "",
    onViewAgain,
    onEditComment,
    className,
}: ProjectCommentBoxProps) {
    const router = useRouter();

    return (
        <Card className="rounded-2xl bg-orange-50/60 ring-1 ring-black/5">
            <CardContent className="p-6 sm:p-8">
                <h2 className="text-xl font-semibold text-orange-600 sm:text-2xl">
                    Your Comment On This Project
                </h2>

                <div className="mt-4 rounded-xl bg-white p-3 ring-1 ring-black/10">
                    <Textarea
                        defaultValue={defaultComment}
                        className="min-h-[160px] resize-none border-0 bg-transparent focus-visible:ring-0"
                    />
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
                    {/* ✅ WORKING BUTTON */}
                    <Button
                        variant="outline"
                        onClick={() => router.back()}
                        className="h-11 rounded-lg border-orange-400 text-orange-600 hover:bg-orange-50"
                    >
                        View Project Again
                    </Button>

                    <Link
                        href='/project/create?type=known-parameter'>
                        <button
                            onClick={onEditComment}
                            className="h-11 rounded-lg text-white bg-orange-500 px-10 font-semibold hover:bg-orange-600"
                        >
                            Edit Comment
                        </button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}
