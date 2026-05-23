"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export const TRIZPrinciples: React.FC<{
    onNext: (numConcepts: number) => void;
    onBack: () => void;
    selectedPrinciples?: string[]; // selected from multiple contradictions
}> = ({ onNext, onBack, selectedPrinciples = [] }) => {
    const [numConcepts, setNumConcepts] = useState(4);

    // If selectedPrinciples exists, map them as table rows
    const principlesTable = selectedPrinciples.length
        ? selectedPrinciples.map((principle, idx) => ({
              id: idx + 1,
              feature: principle,
              preserve: principle,
          }))
        : [
              { id: 1, feature: "Weight of moving object", preserve: "Weight of moving object" },
          ];

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-orange-500 text-center mb-12">TRIZ Principles</h1>

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-orange-500 font-semibold">NO.</th>
                                <th className="px-6 py-4 text-left text-orange-500 font-semibold">Feature to improve</th>
                                <th className="px-6 py-4 text-left text-orange-500 font-semibold">Feature to preserve</th>
                                <th className="px-6 py-4 text-left text-orange-500 font-semibold">TRIZ Principles</th>
                            </tr>
                        </thead>
                        <tbody>
                            {principlesTable.map((principle) => (
                                <tr key={principle.id} className="border-t">
                                    <td className="px-6 py-6">{principle.id}.</td>
                                    <td className="px-6 py-6">{principle.feature}</td>
                                    <td className="px-6 py-6">{principle.preserve}</td>
                                    <td className="px-6 py-6">
                                        <div className="space-y-1">
                                            <div>{principle.feature}</div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex items-center justify-center gap-4 mb-8">
                    <div className="border-2 border-orange-300 rounded-lg px-6 py-3">
                        <span className="font-medium">Select The Number Of Concept Ideas</span>
                    </div>
                    <div className="relative">
                        <select
                            value={numConcepts}
                            onChange={(e) => setNumConcepts(Number(e.target.value))}
                            className="w-20 h-12 px-4 border-2 border-orange-300 rounded-lg focus:border-orange-500 focus:outline-none appearance-none bg-white"
                        >
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                                <option key={num} value={num}>{num}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                    </div>
                </div>

                <Button
                    onClick={() => onNext(numConcepts)}
                    className="w-full max-w-2xl mx-auto block h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg"
                >
                    Generate New Concept Ideas using The Identified Principles
                </Button>
            </div>
        </div>
    );
};
