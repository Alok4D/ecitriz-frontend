"use client";
import React from "react";
import { Button } from "@/components/ui/button";

// Step 4: AI Generated Ideas
export const AIGeneratedIdeas: React.FC<{
  numConcepts: number;
  onNext: () => void;
  onBack: () => void;
}> = ({ numConcepts, onNext, onBack }) => {
  const ideas = Array(numConcepts).fill({
    id: "C1",
    principle: "29. Pneumatics & Hydraulics",
    idea: "Coffee cup with an inflatable internal air chamber inside the walls that expands to increase volume without adding weight, and deflates when not needed."
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-orange-500 text-center mb-12">
          Ideas According to the TRIZ Principle you selected
        </h1>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-orange-500 font-semibold">#C</th>
                <th className="px-6 py-4 text-left text-orange-500 font-semibold">Triz Principle</th>
                <th className="px-6 py-4 text-left text-orange-500 font-semibold">Idea</th>
              </tr>
            </thead>
            <tbody>
              {ideas.map((idea, idx) => (
                <tr key={idx} className="border-t">
                  <td className="px-6 py-6 font-semibold">{idea.id}</td>
                  <td className="px-6 py-6">{idea.principle}</td>
                  <td className="px-6 py-6">{idea.idea}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Button
          onClick={onNext}
          className="w-full max-w-md mx-auto block h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg"
        >
          Edit & Merge Idea
        </Button>
      </div>
    </div>
  );
};