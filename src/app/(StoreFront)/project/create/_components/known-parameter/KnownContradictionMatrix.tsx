"use client";
import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

// TRIZ 39 Technical Parameters
const technicalParameters = [
    "Weight of moving object",
    "Weight of stationary object",
    "Length of moving object",
    "Length of stationary object",
    "Area of moving object",
    "Area of stationary object",
    "Volume of moving object",
    "Volume of stationary object",
    "Speed",
    "Force",
    "Stress or pressure",
    "Shape",
    "Stability of the object's composition",
    "Strength",
    "Duration of action of moving object",
    "Duration of action of stationary object",
    "Temperature",
    "Illumination intensity",
    "Energy used by moving object",
    "Energy used by stationary object",
    "Power",
    "Loss of Energy",
    "Loss of substance",
    "Loss of Information",
    "Loss of Time",
    "Quantity of substance/the matter",
    "Reliability",
    "Measurement accuracy",
    "Manufacturing precision",
    "Harmful side effects",
    "Complexity of device",
    "Degree of automation",
    "Improvement of device",
    "Adaptability or versatility",
    "Device desirability",
    "Repairability",
    "Maintenance",
    "Aesthetics"
];

export const ContradictionMatrix: React.FC<{
    projectTitle: string;
    onNext: (data: any) => void;
    onBack: () => void;
}> = ({ projectTitle, onNext, onBack }) => {
    const [numContradictions, setNumContradictions] = useState(1);
    const [contradictions, setContradictions] = useState<Array<{ improve: string; preserve: string }>>([
        { improve: "", preserve: "" }
    ]);

    // const [projectData, setProjectData] = useState<any>({
    //     contradictionType: "one" as "one" | "multiple"
    // });

    // useEffect(() => {
    //     const params = new URLSearchParams(window.location.search);
    //     params.set("contradiction", projectData.contradictionType);
    //     window.history.replaceState(null, "", `?${params.toString()}`);
    // }, [projectData.contradictionType]);

    const handleNumChange = (num: number) => {
        setNumContradictions(num);
        // Adjust contradictions array to match selected number
        setContradictions(prev => {
            const newContradictions = prev.slice(0, num);
            while (newContradictions.length < num) {
                newContradictions.push({ improve: "", preserve: "" });
            }
            return newContradictions;
        });
    };

    const updateContradiction = (index: number, field: 'improve' | 'preserve', value: string) => {
        setContradictions(prev => {
            const newContradictions = [...prev];
            newContradictions[index] = { ...newContradictions[index], [field]: value };
            return newContradictions;
        });
    };

    const handleSubmit = () => {
        const validContradictions = contradictions.filter(c => c.improve && c.preserve);
        if (validContradictions.length === 0) {
            toast.error("Please select at least one improve/preserve pair");
            return;
        }
        if (validContradictions.length !== numContradictions) {
            toast.error(`Please complete all ${numContradictions} contradiction(s)`);
            return;
        }

        onNext({
            numContradictions,
            contradictions: validContradictions
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold mb-2">
                        Project Title: <span className="text-orange-500">{projectTitle}</span>
                    </h1>
                    <p className="text-gray-600 max-w-3xl mx-auto">
                        Select the <span className="text-orange-500 font-semibold">AI-TRIZ Contradiction Matrix</span>. When you describe the problem, ensure that your selection is based on One clear technical contradiction, expressed using the 39 Technical Parameters.
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                    <h2 className="text-2xl font-bold text-center mb-8">Describe your Problem</h2>

                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-semibold mb-6">
                            How can I <span className="text-green-500">improve X</span> without{" "}
                            <span className="text-red-500">Worsening Y</span>?
                        </h3>

                        <div className="flex items-center justify-center gap-4 mb-8">
                            <div className="border-2 border-orange-300 rounded-lg px-6 py-3 bg-orange-50">
                                <span className="font-medium text-orange-800">Number of Technical Contradiction</span>
                            </div>
                            <div className="relative">
                                <Select value={numContradictions.toString()} onValueChange={(value) => handleNumChange(Number(value))}>
                                    <SelectTrigger className="w-24 h-12 border-2 border-orange-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {[1, 2, 3, 4, 5].map(num => (
                                            <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6 mb-8">
                        {contradictions.map((contradiction, index) => (
                            <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 border-2 border-orange-100 rounded-xl bg-gradient-to-br from-orange-50/50 to-orange-50/0">
                                {/* Improve */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                                                <path d="M12 19V5M12 5L5 12M12 5L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <h4 className="text-xl font-semibold text-green-500">Improve:</h4>
                                    </div>
                                    <Select value={contradiction.improve} onValueChange={(value) => updateContradiction(index, 'improve', value)}>
                                        <SelectTrigger className="w-full h-12 border-2 border-orange-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200">
                                            <SelectValue placeholder="Feature to improve" />
                                        </SelectTrigger>
                                        <SelectContent className="max-h-60 overflow-auto">
                                            {technicalParameters.map((param, idx) => (
                                                <SelectItem key={idx} value={param}>{idx + 1}. {param}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Preserve */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                                                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                                                <path d="M15 9L9 15M9 9L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <h4 className="text-xl font-semibold text-red-500">Without Worsening:</h4>
                                    </div>
                                    <Select value={contradiction.preserve} onValueChange={(value) => updateContradiction(index, 'preserve', value)}>
                                        <SelectTrigger className="w-full h-12 border-2 border-orange-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200">
                                            <SelectValue placeholder="Feature to preserve" />
                                        </SelectTrigger>
                                        <SelectContent className="max-h-60 overflow-auto">
                                            {technicalParameters.map((param, idx) => (
                                                <SelectItem key={idx} value={param}>{idx + 1}. {param}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Button
                        onClick={handleSubmit}
                        className="w-full max-w-md mx-auto block h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
                    >
                        Find TRIZ Principles
                    </Button>
                </div>
            </div>
        </div>
    );
};
