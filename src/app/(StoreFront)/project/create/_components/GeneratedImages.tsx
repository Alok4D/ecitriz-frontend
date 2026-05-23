"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

// Step 8: Generated Images Display
export const GeneratedImages: React.FC<{
    projectTitle: string;
    onNext: () => void;
    onBack: () => void;
}> = ({ projectTitle, onNext, onBack }) => {
    const concepts = [
        { id: "C1", title: "Inflatable Double-Wall Volume Cup", images: [1, 2, 3, 4] },
        { id: "C1", title: "Inflatable Double-Wall Volume Cup", images: [1, 2, 3, 4] },
        { id: "C1", title: "Inflatable Double-Wall Volume Cup", images: [1, 2, 3, 4] },
        { id: "C1", title: "Inflatable Double-Wall Volume Cup", images: [1, 2, 3, 4] }
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-3xl font-bold text-orange-500 text-center mb-2">
                        Generated Image prompts based on Ideas
                    </h1>
                    <p className="text-xl text-center">
                        Project Tittle: <span className="text-orange-500 font-semibold">{projectTitle}</span>
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-orange-500 font-semibold">#C</th>
                                <th className="px-6 py-4 text-left text-orange-500 font-semibold">Idea Tittle</th>
                                <th className="px-6 py-4 text-left text-orange-500 font-semibold">Image</th>
                            </tr>
                        </thead>
                        <tbody>
                            {concepts.map((concept, idx) => (
                                <tr key={idx} className="border-t">
                                    <td className="px-6 py-6 font-semibold align-top">{concept.id}</td>
                                    <td className="px-6 py-6 align-top">{concept.title}</td>
                                    <td className="px-6 py-6">
                                        <div className="grid grid-cols-4 gap-3">
                                            {concept.images.map((img, imgIdx) => (
                                                <div key={imgIdx} className="bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                                                    <div className="w-full h-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                                                        <Image src="/images/project/mug.png" alt="Coffee" width={196} height={196} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <Button
                    onClick={onNext}
                    className="w-full max-w-md mx-auto block h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg"
                >
                    Select the Concept Ideas
                </Button>
            </div>
        </div>
    );
};