"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

// Step 7: Edit Generated Prompts
export const EditGeneratedPrompts: React.FC<{
  onNext: () => void;
  onBack: () => void;
}> = ({ onNext, onBack }) => {
  const [prompts, setPrompts] = useState([
    { id: "C1", text: "Photorealistic product render of a modern white ceramic coffee mug on a clean studio background, cutaway cross-section showing a sealed inflatable TPU air bladder embedded inside the double-wall of the mug. Show two states side-by-side: (A) bladder deflated (standard volume) and (B) bladder inflated (larger internal liquid cavity). Include subtle callouts with arrows labeling 'air bladder', 'double wall', 'expanded inner volume'. High detail, sharp edges, realistic materials, soft shadows, 4k.", editing: false },
    { id: "C1", text: "Photorealistic product render of a modern white ceramic coffee mug on a clean studio background, cutaway cross-section showing a sealed inflatable TPU air bladder embedded inside the double-wall of the mug. Show two states side-by-side: (A) bladder deflated (standard volume) and (B) bladder inflated (larger internal liquid cavity). Include subtle callouts with arrows labeling 'air bladder', 'double wall', 'expanded inner volume'. High detail, sharp edges, realistic materials, soft shadows, 4k.", editing: false },
    { id: "C1", text: "Photorealistic product render of a modern white ceramic coffee mug on a clean studio background, cutaway cross-section showing a sealed inflatable TPU air bladder embedded inside the double-wall of the mug. Show two states side-by-side: (A) bladder deflated (standard volume) and (B) bladder inflated (larger internal liquid cavity). Include subtle callouts with arrows labeling 'air bladder', 'double wall', 'expanded inner volume'. High detail, sharp edges, realistic materials, soft shadows, 4k.", editing: false },
    { id: "C1", text: "Photorealistic product render of a modern white ceramic coffee mug on a clean studio background, cutaway cross-section showing a sealed inflatable TPU air bladder embedded inside the double-wall of the mug. Show two states side-by-side: (A) bladder deflated (standard volume) and (B) bladder inflated (larger internal liquid cavity). Include subtle callouts with arrows labeling 'air bladder', 'double wall', 'expanded inner volume'. High detail, sharp edges, realistic materials, soft shadows, 4k.", editing: false }
  ]);

  const handleEdit = (index: number) => {
    const newPrompts = [...prompts];
    newPrompts[index].editing = true;
    setPrompts(newPrompts);
  };

  const handleSave = (index: number) => {
    const newPrompts = [...prompts];
    newPrompts[index].editing = false;
    setPrompts(newPrompts);
    toast.success("Prompt saved");
  };

  const handleCancel = (index: number) => {
    const newPrompts = [...prompts];
    newPrompts[index].editing = false;
    setPrompts(newPrompts);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-orange-500 text-center mb-12">
          Generated Image prompts based on Ideas
        </h1>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="space-y-6">
            {prompts.map((prompt, index) => (
              <div key={index} className="border-b pb-6 last:border-0">
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-1 font-semibold text-orange-500">{prompt.id}</div>
                  <div className="col-span-11">
                    {prompt.editing ? (
                      <div>
                        <Textarea
                          value={prompt.text}
                          onChange={(e) => {
                            const newPrompts = [...prompts];
                            newPrompts[index].text = e.target.value;
                            setPrompts(newPrompts);
                          }}
                          className="min-h-[120px] border-gray-300"
                        />
                        <div className="flex gap-2 mt-3">
                          <Button
                            onClick={() => handleCancel(index)}
                            variant="outline"
                            className="px-8 border-2 border-red-500 text-red-500 hover:bg-red-50"
                          >
                            Cancel
                          </Button>
                          <Button
                            onClick={() => handleSave(index)}
                            className="px-8 bg-green-500 hover:bg-green-600 text-white"
                          >
                            Save
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-700">{prompt.text}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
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
                        <div key={imgIdx} className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                          <div className="w-full h-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                            <span className="text-4xl">☕</span>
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