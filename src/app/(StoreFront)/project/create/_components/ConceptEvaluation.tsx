"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

// Step 9: Concept Evaluation Table
export const ConceptEvaluation: React.FC<{
  onNext: () => void;
  onBack: () => void;
}> = ({ onNext, onBack }) => {
  const [criteria, setCriteria] = useState([
    { name: "Cri-1", weight: 30, ref: 5, concepts: [5, 5, 5, 5] },
    { name: "Cri-2", weight: 30, ref: 5, concepts: [5, 5, 5, 5] },
    { name: "Cri-1", weight: 30, ref: 5, concepts: [5, 5, 5, 5] },
    { name: "Cri-2", weight: 30, ref: 5, concepts: [5, 5, 5, 5] }
  ]);

  const calculateTotal = (conceptIndex: number) => {
    return criteria.reduce((sum, crit) => {
      return sum + (crit.concepts[conceptIndex] * crit.weight);
    }, 0);
  };

  const calculateRank = () => {
    const totals = [0, 1, 2, 3, 4].map(idx => ({
      index: idx,
      total: idx === 0 ? 100 : calculateTotal(idx - 1)
    }));
    return totals.sort((a, b) => b.total - a.total).map((t, idx) => ({
      ...t,
      rank: idx + 1
    }));
  };

  const ranks = calculateRank();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-orange-500 text-center mb-12">
          Select The Concept Ideas:
        </h1>

        <div className="bg-white rounded-2xl shadow-lg overflow-x-auto mb-8">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-orange-500 font-semibold">Criteria Selection</th>
                <th className="px-4 py-3 text-center text-orange-500 font-semibold">W/100</th>
                <th className="px-4 py-3 text-center" colSpan={2}>
                  <div className="text-orange-500 font-semibold">Ref</div>
                </th>
                <th className="px-4 py-3 text-center" colSpan={2}>
                  <div className="text-orange-500 font-semibold">C1</div>
                </th>
                <th className="px-4 py-3 text-center" colSpan={2}>
                  <div className="text-orange-500 font-semibold">C2</div>
                </th>
                <th className="px-4 py-3 text-center" colSpan={2}>
                  <div className="text-orange-500 font-semibold">C3</div>
                </th>
                <th className="px-4 py-3 text-center" colSpan={2}>
                  <div className="text-orange-500 font-semibold">C4</div>
                </th>
              </tr>
              <tr className="bg-gray-50 border-t">
                <th className="px-4 py-2"></th>
                <th className="px-4 py-2"></th>
                <th className="px-4 py-2 text-xs text-gray-600">Rating /5</th>
                <th className="px-4 py-2 text-xs text-gray-600">Wt. Score</th>
                <th className="px-4 py-2 text-xs text-gray-600">Rating /5</th>
                <th className="px-4 py-2 text-xs text-gray-600">Wt. Score</th>
                <th className="px-4 py-2 text-xs text-gray-600">Rating /5</th>
                <th className="px-4 py-2 text-xs text-gray-600">Wt. Score</th>
                <th className="px-4 py-2 text-xs text-gray-600">Rating /5</th>
                <th className="px-4 py-2 text-xs text-gray-600">Wt. Score</th>
                <th className="px-4 py-2 text-xs text-gray-600">Rating /5</th>
                <th className="px-4 py-2 text-xs text-gray-600">Wt. Score</th>
              </tr>
            </thead>
            <tbody>
              {criteria.map((crit, idx) => (
                <tr key={idx} className="border-t">
                  <td className="px-4 py-4 font-semibold">{crit.name}</td>
                  <td className="px-4 py-4 text-center">{crit.weight}</td>
                  <td className="px-4 py-4 text-center text-red-500">{crit.ref}</td>
                  <td className="px-4 py-4 text-center">{crit.ref * crit.weight}</td>
                  {crit.concepts.map((rating, cIdx) => (
                    <React.Fragment key={cIdx}>
                      <td className="px-4 py-4 text-center text-red-500">{rating}</td>
                      <td className="px-4 py-4 text-center">{rating * crit.weight}</td>
                    </React.Fragment>
                  ))}
                </tr>
              ))}
              <tr className="border-t">
                <td className="px-4 py-4 text-center" colSpan={2}>
                  <button className="text-orange-500 flex items-center gap-2 mx-auto hover:underline">
                    <Plus size={16} />
                    <span>Add Criteria</span>
                  </button>
                </td>
                <td colSpan={10}></td>
              </tr>
              <tr className="border-t bg-gray-50">
                <td className="px-4 py-4 font-bold">Total</td>
                <td className="px-4 py-4 text-center font-bold">100</td>
                <td className="px-4 py-4 text-center font-bold" colSpan={2}>150</td>
                {[0, 1, 2, 3].map(idx => (
                  <td key={idx} className="px-4 py-4 text-center font-bold" colSpan={2}>{calculateTotal(idx)}</td>
                ))}
              </tr>
              <tr className="bg-orange-500 text-white">
                <td className="px-4 py-4 font-bold">Rank</td>
                <td></td>
                {ranks.map((rank, idx) => (
                  <td key={idx} className="px-4 py-4 text-center font-bold text-2xl" colSpan={2}>
                    {rank.rank}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex justify-center gap-4 mb-4">
          <button className="text-3xl">&larr;</button>
          <div className="h-2 bg-orange-500 rounded-full" style={{ width: '300px' }}></div>
          <button className="text-3xl">&rarr;</button>
        </div>

        <div className="flex justify-center gap-4">
          <Button
            onClick={onBack}
            variant="outline"
            className="px-12 h-12 border-2 border-orange-500 text-orange-500 hover:bg-orange-50 font-semibold rounded-lg"
          >
            Back To Previous Page
          </Button>
          <Button
            onClick={onNext}
            className="px-12 h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg"
          >
            Go To Next Page
          </Button>
        </div>
      </div>
    </div>
  );
};