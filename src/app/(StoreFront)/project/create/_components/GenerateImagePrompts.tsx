"use client";
import React from "react";
import { Button } from "@/components/ui/button";

// Step 6: Generate Image Prompts
export const GenerateImagePrompts: React.FC<{
  onNext: () => void;
  onBack: () => void;
}> = ({ onNext, onBack }) => {
  const prompts = [
    {
      id: "C1",
      principle: "29. Pneumatics & Hydraulics",
      prompt: "Photorealistic product render of a modern white ceramic coffee mug on a clean studio background, cutaway cross-section showing a sealed inflatable TPU air bladder embedded inside the double-wall of the mug. Show two states side-by-side: (A) bladder deflated (standard volume) and (B) bladder inflated (larger internal liquid cavity). Include subtle callouts with arrows labeling 'air bladder', 'double wall', 'expanded inner volume'. High detail, sharp edges, realistic materials, soft shadows, 4k."
    },
    {
      id: "C1",
      principle: "29. Pneumatics & Hydraulics",
      prompt: "Photorealistic product render of a modern white ceramic coffee mug on a clean studio background, cutaway cross-section showing a sealed inflatable TPU air bladder embedded inside the double-wall of the mug. Show two states side-by-side: (A) bladder deflated (standard volume) and (B) bladder inflated (larger internal liquid cavity). Include subtle callouts with arrows labeling 'air bladder', 'double wall', 'expanded inner volume'. High detail, sharp edges, realistic materials, soft shadows, 4k."
    },
    {
      id: "C1",
      principle: "29. Pneumatics & Hydraulics",
      prompt: "Photorealistic product render of a modern white ceramic coffee mug on a clean studio background, cutaway cross-section showing a sealed inflatable TPU air bladder embedded inside the double-wall of the mug. Show two states side-by-side: (A) bladder deflated (standard volume) and (B) bladder inflated (larger internal liquid cavity). Include subtle callouts with arrows labeling 'air bladder', 'double wall', 'expanded inner volume'. High detail, sharp edges, realistic materials, soft shadows, 4k."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-orange-500 text-center mb-12">
          Generated Image prompts based on Ideas
        </h1>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-orange-500 font-semibold">#C</th>
                <th className="px-6 py-4 text-left text-orange-500 font-semibold">Triz Principle</th>
                <th className="px-6 py-4 text-left text-orange-500 font-semibold">Generated Image prompts</th>
              </tr>
            </thead>
            <tbody>
              {prompts.map((prompt, idx) => (
                <tr key={idx} className="border-t">
                  <td className="px-6 py-6 font-semibold align-top">{prompt.id}</td>
                  <td className="px-6 py-6 align-top">{prompt.principle}</td>
                  <td className="px-6 py-6">{prompt.prompt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Button
          onClick={onNext}
          className="w-full max-w-md mx-auto block h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg"
        >
          Generate Image
        </Button>
      </div>
    </div>
  );
};