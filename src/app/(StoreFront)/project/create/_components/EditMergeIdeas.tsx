"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Plus } from "lucide-react";

// Step 5: Edit & Merge Ideas
export const EditMergeIdeas: React.FC<{
  onNext: (mergedIdeas: any[]) => void;
  onBack: () => void;
}> = ({ onNext, onBack }) => {
  const [ideas, setIdeas] = useState([
    { id: "C1", text: "Coffee cup with an inflatable internal air chamber inside the walls that expands to increase volume without adding weight, and deflates when not needed.", editing: false },
    { id: "C1", text: "Coffee cup with an inflatable internal air chamber inside the walls that expands to increase volume without adding weight, and deflates when not needed.", editing: false },
    { id: "C1", text: "Coffee cup with an inflatable internal air chamber inside the walls that expands to increase volume without adding weight, and deflates when not needed.", editing: false },
    { id: "C1", text: "Coffee cup with an inflatable internal air chamber inside the walls that expands to increase volume without adding weight, and deflates when not needed.", editing: false }
  ]);

  const [selectedForMerge, setSelectedForMerge] = useState<number[]>([]);
  const [showMergeDropdown, setShowMergeDropdown] = useState(false);

  const handleEdit = (index: number) => {
    const newIdeas = [...ideas];
    newIdeas[index].editing = true;
    setIdeas(newIdeas);
  };

  const handleSave = (index: number) => {
    const newIdeas = [...ideas];
    newIdeas[index].editing = false;
    setIdeas(newIdeas);
    toast.success("Idea saved");
  };

  const handleCancel = (index: number) => {
    const newIdeas = [...ideas];
    newIdeas[index].editing = false;
    setIdeas(newIdeas);
  };

  const handleTextChange = (index: number, text: string) => {
    const newIdeas = [...ideas];
    newIdeas[index].text = text;
    setIdeas(newIdeas);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-orange-500 text-center mb-12">
          Edit & Merge Your Idea
        </h1>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-orange-500 font-semibold">#C</th>
                <th className="px-6 py-4 text-left text-orange-500 font-semibold">Idea</th>
                <th className="px-6 py-4 w-20"></th>
              </tr>
            </thead>
            <tbody>
              {ideas.map((idea, index) => (
                <tr key={index} className="border-t">
                  <td className="px-6 py-6 font-semibold align-top">{idea.id}</td>
                  <td className="px-6 py-6">
                    {idea.editing ? (
                      <div>
                        <Textarea
                          value={idea.text}
                          onChange={(e) => handleTextChange(index, e.target.value)}
                          className="min-h-[100px] border-gray-300"
                        />
                        <div className="flex gap-2 mt-3">
                          <Button
                            onClick={() => handleCancel(index)}
                            variant="outline"
                            className="flex-1 border-2 border-red-500 text-red-500 hover:bg-red-50"
                          >
                            Cancel
                          </Button>
                          <Button
                            onClick={() => handleSave(index)}
                            className="flex-1 bg-green-500 hover:bg-green-600 text-white"
                          >
                            Save
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <p>{idea.text}</p>
                    )}
                  </td>
                  <td className="px-6 py-6 align-top">
                    {!idea.editing && (
                      <button
                        onClick={() => handleEdit(index)}
                        className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white hover:bg-orange-600 transition"
                      >
                        <Plus size={20} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Button
          onClick={() => onNext(ideas)}
          className="w-full max-w-md mx-auto block h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg"
        >
          Continue
        </Button>
      </div>
    </div>
  );
};