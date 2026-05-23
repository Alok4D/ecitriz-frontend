// 'use client'

// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import { Button } from '@/components/ui/button'
// import { Checkbox } from '@/components/ui/checkbox'

// /* -----------------------------
//    2. TRIZ Principles Table Page
// --------------------------------*/
// export function TrizPrinciplesPage() {
//   return (
//     <div className="max-w-7xl mx-auto space-y-8">
//       <h2 className="text-2xl font-semibold text-center">TRIZ Principles</h2>

//       <div className="overflow-x-auto rounded-xl border">
//         <table className="w-full text-sm">
//           <thead className="bg-muted">
//             <tr>
//               <th className="p-3 text-left">No.</th>
//               <th className="p-3 text-left">Feature Conflict</th>
//               <th className="p-3 text-left">Improving Parameter</th>
//               <th className="p-3 text-left">Worsening Parameter</th>
//               <th className="p-3 text-left">TRIZ Principles</th>
//               <th className="p-3 text-center">Select</th>
//             </tr>
//           </thead>
//           <tbody>
//             {[1, 2, 3, 4].map(row => (
//               <tr key={row} className="border-t">
//                 <td className="p-3">{row}</td>
//                 <td className="p-3">Sample conflict description</td>
//                 <td className="p-3 bg-green-50">#14 Strength</td>
//                 <td className="p-3 bg-red-50">#1 Weight of moving object</td>
//                 <td className="p-3 space-y-1">
//                   <p>1. Segmentation</p>
//                   <p>15. Dynamics</p>
//                   <p>40. Composite materials</p>
//                 </td>
//                 <td className="p-3 text-center space-y-2">
//                   <Checkbox />
//                   <Checkbox />
//                   <Checkbox />
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <div className="grid md:grid-cols-2 gap-6">
//         <Card>
//           <CardHeader>
//             <CardTitle>Common Principles</CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-1 text-sm">
//             <p>40. Composite Materials</p>
//             <p>1. Segmentation</p>
//             <p>5. Merging</p>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle>Other Selected Principles</CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-1 text-sm">
//             <p>7. Nested Doll</p>
//             <p>31. Porous Materials</p>
//           </CardContent>
//         </Card>
//       </div>

//       <Button className="w-full">
//         Generate New Concept Ideas using the Identified Principles
//       </Button>
//     </div>
//   )
// }


"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

// Sample data exactly matching screenshot structure
const tableData = [
  {
    row: 1,
    improve: "7. Weight of moving object",
    preserve: "1. Weight of moving object",
    principles: [
      "1. Weight of moving object",
      "7. Weight of moving object", 
      "1. Weight of moving object"
    ]
  },
  {
    row: 2,
    improve: "7. Weight of moving object",
    preserve: "1. Weight of moving object",
    principles: [
      "1. Weight of moving object",
      "7. Weight of moving object",
      "1. Weight of moving object"
    ]
  },
  {
    row: 3,
    improve: "7. Weight of moving object", 
    preserve: "1. Weight of moving object",
    principles: [
      "1. Weight of moving object",
      "7. Weight of moving object",
      "1. Weight of moving object"
    ]
  },
  {
    row: 4,
    improve: "7. Weight of moving object",
    preserve: "1. Weight of moving object",
    principles: [
      "1. Weight of moving object",
      "7. Weight of moving object"
    ]
  }
];

const commonPrinciples = ["1. Weight of moving object"];
const otherPrinciples = ["7. Weight of moving object"];

export const MultipleContradictionTrizPrinciples: React.FC<{
  onGenerateIdeas: (selectedPrinciples: string[]) => void;
  onBack: () => void;
}> = ({ onGenerateIdeas, onBack }) => {
  const [selectedPrinciples, setSelectedPrinciples] = useState<Set<number>>(new Set());

  const togglePrinciple = (rowIndex: number, principleIndex: number) => {
    const newSelected = new Set(selectedPrinciples);
    const key = rowIndex * 100 + principleIndex;
    
    if (newSelected.has(key)) {
      newSelected.delete(key);
    } else {
      newSelected.add(key);
    }
    setSelectedPrinciples(newSelected);
  };

  const handleGenerateIdeas = () => {
    // Extract unique selected principles logic here
    const selectedPrincipleStrings = Array.from(selectedPrinciples).map(key => {
      const rowIndex = Math.floor(key / 100);
      const principleIndex = key % 100;
      return tableData[rowIndex]?.principles[principleIndex] || '';
    }).filter(p => p);
    onGenerateIdeas(selectedPrincipleStrings);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">TRIZ Principles</h1>
        </div>

        {/* Main Table - EXACT screenshot columns */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-orange-50 border-b-2 border-orange-200">
                <th className="p-4 text-left text-sm font-semibold text-gray-800 border-r border-orange-100 w-12">No</th>
                <th className="p-4 text-left text-sm font-semibold text-gray-800 border-r border-orange-100">Feature to improve</th>
                <th className="p-4 text-left text-sm font-semibold text-gray-800 border-r border-orange-100">Feature to preserve</th>
                <th className="p-4 text-left text-sm font-semibold text-gray-800 border-r border-orange-100">TRIZ Principles</th>
                <th className="p-4 text-center text-sm font-semibold text-gray-800 w-24">Select</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row) => (
                <tr key={row.row} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="p-4 text-center font-medium text-gray-900 border-r border-gray-100">{row.row}</td>
                  <td className="p-4 text-sm text-gray-800 font-medium">{row.improve}</td>
                  <td className="p-4 text-sm text-gray-800 font-medium">{row.preserve}</td>
                  <td className="p-4 pr-2">
                    <div className="space-y-1">
                      {row.principles.map((principle, idx) => (
                        <div 
                          key={idx}
                          className="flex items-center p-1.5 rounded cursor-pointer hover:bg-orange-50 group"
                          onClick={() => togglePrinciple(row.row - 1, idx)}
                        >
                          <Checkbox 
                            checked={selectedPrinciples.has((row.row - 1) * 100 + idx)}
                            onCheckedChange={() => togglePrinciple(row.row - 1, idx)}
                            className="h-4 w-4 flex-shrink-0 mr-2"
                          />
                          <span className={`text-xs ${selectedPrinciples.has((row.row - 1) * 100 + idx) ? 'font-semibold text-orange-800' : 'text-gray-700'}`}>
                            {principle}
                          </span>
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <div className="space-y-1">
                      {row.principles.slice(0, 3).map((_, idx) => (
                        <Checkbox 
                          key={idx}
                          checked={selectedPrinciples.has((row.row - 1) * 100 + idx)}
                          onCheckedChange={() => togglePrinciple(row.row - 1, idx)}
                          className="h-4 w-4 mx-auto block"
                        />
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Two Cards - EXACT screenshot layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-2 border-orange-200 shadow-lg hover:shadow-xl transition-all">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-bold text-orange-800">Common Principles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {commonPrinciples.map((principle, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <Checkbox checked className="h-4 w-4" disabled />
                  <span className="font-medium text-orange-900 text-sm">{principle}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-2 border-orange-200 shadow-lg hover:shadow-xl transition-all">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-bold text-orange-800">Other Selected Principles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {otherPrinciples.map((principle, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <Checkbox checked className="h-4 w-4" disabled />
                  <span className="font-medium text-orange-900 text-sm">{principle}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* EXACT Generate Button */}
        <Button 
          onClick={handleGenerateIdeas}
          className="w-full max-w-2xl mx-auto block h-14 text-lg font-bold bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-xl hover:shadow-2xl text-white rounded-2xl px-12 transition-all"
        >
          {/* Generate New Concept Ideas using the Identified Principles */}
          Continue
        </Button>
      </div>
    </div>
  );
};
