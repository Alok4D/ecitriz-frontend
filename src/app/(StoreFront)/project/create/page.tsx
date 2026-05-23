"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { ProjectInitialForm } from "./_components/ProjectInitialForm";
import { ContradictionMatrix } from "./_components/known-parameter/KnownContradictionMatrix";
import { TRIZPrinciples } from "./_components/TRIZPrinciples";
import { AIGeneratedIdeas } from "./_components/AIGeneratedIdeas";
import { EditMergeIdeas } from "./_components/EditMergeIdeas";
import { GenerateImagePrompts } from "./_components/GenerateImagePrompts";
import { EditGeneratedPrompts } from "./_components/EditGeneratedPrompts";
import { GeneratedImages } from "./_components/GeneratedImages";
import { ConceptEvaluation } from "./_components/ConceptEvaluation";
import { SelectedConceptDetails } from "./_components/SelectedConceptDetails";
import { ProjectSavedSuccess } from "./_components/ProjectSavedSuccess";
import { ProjectSubmittedSuccess } from "./_components/ProjectSubmittedSuccess";
import { MultipleContradictionTrizPrinciples } from "./_components/known-parameter/multiple-contradiction/MultipleContradictionTrizPrinciples";
import { DescribeProblemPage } from "./_components/DescribeProblemPage";
import UnknownTrizPrinciples from "./_components/unknown-parameter/UnknownTrizPrinciples";

export default function TRIZProjectFlow() {
    const searchParams = useSearchParams();
    const type = searchParams.get("type"); // known-parameter | unknown-parameter

    const [step, setStep] = useState(1);
    const [projectData, setProjectData] = useState<any>({
        contradictionType: "one" as "one" | "multiple"
    });

    // useEffect(() => {
    //     const params = new URLSearchParams(window.location.search);
    //     params.set("contradiction", projectData.contradictionType);
    //     window.history.replaceState(null, "", `?${params.toString()}`);
    // }, [projectData.contradictionType]);


    /* ---------------- Step Handlers ---------------- */

    const handleStep1Complete = (data: any) => {
        setProjectData((prev: any) => ({ ...prev, ...data }));
        setStep(2);
    };

    const handleStep2Complete = (data: any) => {
        const contradictionType =
            data.numContradictions === 1 ? "one" : "multiple";

        setProjectData((prev: any) => ({
            ...prev,
            ...data,
            contradictionType
        }));

        setStep(3);
    };


    const handleStep3Complete = (numConcepts: number) => {
        setProjectData((prev: any) => ({ ...prev, numConcepts }));
        setStep(4);
    };

    const handleStep4Complete = (numConcepts: number) => {
        setProjectData((prev: any) => ({ ...prev, numConcepts }));
        setStep(5);
    };

    /* ---------------- Step Renderer ---------------- */

    const renderStep = () => {
        switch (step) {
            case 1:
                return <ProjectInitialForm onNext={handleStep1Complete} />;

            case 2:
                if (type === "known-parameter") {
                    return (
                        <ContradictionMatrix
                            projectTitle={projectData.projectTitle}
                            onNext={handleStep2Complete}
                            onBack={() => setStep(1)}
                        />
                    );
                }

                if (type === "unknown-parameter") {
                    return (
                        <DescribeProblemPage
                            onNext={() => setStep(3)}
                            onBack={() => setStep(1)}
                        />
                    );
                }

                return (
                    <div className="min-h-screen flex items-center justify-center">
                        <p className="text-gray-500">Invalid project type</p>
                    </div>
                );

            case 3:
                if (projectData.contradictionType === "multiple") {
                    return (
                        <MultipleContradictionTrizPrinciples
                            onGenerateIdeas={(selectedPrinciples: string[]) => {
                                // save selected principles in projectData
                                setProjectData((prev: any) => ({ ...prev, selectedPrinciples }));
                                setStep(4); // move to TRIZPrinciples page to select number of concepts
                            }}
                            onBack={() => setStep(2)}
                        />
                    );
                }

                if (type === "unknown-parameter") {
                    return (
                        <UnknownTrizPrinciples
                            onBack={() => setStep(2)}
                            onNext={(selectedPrinciples: string[]) => {
                                setProjectData((prev: any) => ({
                                    ...prev,
                                    selectedPrinciples,
                                }));
                                setStep(4);
                            }}
                        />
                    );
                }

                // single contradiction goes directly to TRIZPrinciples
                return (
                    <TRIZPrinciples
                        onNext={handleStep3Complete}
                        onBack={() => setStep(2)}
                    />
                );


            case 4:
                return (
                    <TRIZPrinciples
                        selectedPrinciples={projectData.selectedPrinciples}
                        onNext={handleStep4Complete} // now user selects numConcepts
                        onBack={() => setStep(3)}
                    />

                    // <TRIZPrinciples
                    //     selectedPrinciples={projectData.selectedPrinciples}
                    //     onNext={(numConcepts) => {
                    //         setProjectData((prev: any) => ({ ...prev, numConcepts }));
                    //         setStep(5);
                    //     }}
                    //     onBack={() => setStep(3)}
                    // />

                );

            case 5:
                return (
                    <AIGeneratedIdeas
                        numConcepts={projectData.numConcepts}
                        onNext={() => setStep(6)}
                        onBack={() => setStep(4)}
                    />
                );

            case 6:
                return (
                    <EditMergeIdeas
                        onNext={() => setStep(7)}
                        onBack={() => setStep(5)}
                    />
                );

            case 7:
                return (
                    <GenerateImagePrompts
                        onNext={() => setStep(8)}
                        onBack={() => setStep(6)}
                    />
                );

            case 8:
                return (
                    <EditGeneratedPrompts
                        onNext={() => setStep(9)}
                        onBack={() => setStep(7)}
                    />
                );

            case 9:
                return (
                    <GeneratedImages
                        projectTitle={projectData.projectTitle}
                        onNext={() => setStep(10)}
                        onBack={() => setStep(8)}
                    />
                );

            case 10:
                return (
                    <ConceptEvaluation
                        onNext={() => setStep(11)}
                        onBack={() => setStep(9)}
                    />
                );

            case 11:
                return (
                    <SelectedConceptDetails
                        onSave={() => setStep(12)}
                        onSubmit={() => setStep(13)}
                        onBack={() => setStep(10)}
                    />
                );

            case 12:
                return <ProjectSavedSuccess />;

            case 13:
                return <ProjectSubmittedSuccess />;

            default:
                return null;
        }
    };

    return <>{renderStep()}</>;
}
