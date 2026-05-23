"use client";

import React, { useState } from "react";
import { ContradictionMatrix } from "../project/create/_components/known-parameter/KnownContradictionMatrix";

// ✅ import your NEXT screen here
// example:
import { TRIZPrinciples } from "../project/create/_components/TRIZPrinciples";
import { useRouter } from "next/navigation";

type Step = "matrix" | "principles";

export default function ContradictionMatrixPage() {
    const [step, setStep] = useState<Step>("matrix");
    const [matrixData, setMatrixData] = useState<any>(null);
    const router = useRouter();

    const projectTitle = "Everyday Coffee Cup"; // ✅ replace from params/api/state

    return (
        <>
            {step === "matrix" && (
                <ContradictionMatrix
                    projectTitle={projectTitle}
                    onBack={() => {
                        // ✅ if you want go previous page:
                        // router.back()
                        console.log("back");
                    }}
                    onNext={(data) => {
                        // ✅ store data and show next component
                        router.push('/triz/segmentation') // example navigation
                        setMatrixData(data);
                        setStep("principles");
                    }}
                />
            )}
        </>
    );
}
