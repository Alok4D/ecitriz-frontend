"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

// Step 10: Selected Concept Details
export const SelectedConceptDetails: React.FC<{
    onSave: () => void;
    onSubmit: () => void;
    onBack: () => void;
}> = ({ onSave, onSubmit, onBack }) => {
    const [description, setDescription] = useState("This concept is a coffee mug with a variable-capacity base. Instead of a single fixed internal volume, the mug features a flexible bellows chamber integrated into its lower body. The user can keep the mug compact by collapsing the bellows for a smaller drink, and expand it when more coffee is needed—without changing the rim size or requiring a larger mug.");

    const [features, setFeatures] = useState([
        "Adjustable capacity (expand/collapse): the bellows chamber increases/decreases internal volume on demand.",
        "Two-state locking: a mechanical lock (twist ring / latch) holds the mug safely in collapsed or expanded mode (prevents accidental collapse while drinking).",
        "Air/pressure management valve: a small one-way / check-valve style vent makes expansion smooth and helps prevent unwanted reverse flow/pressure  effects.",
        "Leak-proof sealing interfaces: gaskets + clamped flange/overmold joints around the bellows to keep the mug sealed under normal use (bellows are  commonly used as flexible sealed elements).",
        "Thermal protection option: double-wall insulation (or a vacuum-insulated shell) to reduce heat transfer and keep the outside cooler.",
        "Smart temperature control option: temperature sensor + heater base + phone control (like commercial smart mugs that use an app)-",
        "Volume indicator: markings or a small window/scale that shows the current capacity and fill level (useful because the mug changes size).",
        "Modular, easy-clean base: detachable bottom module (bellows + valve) for deep cleaning and maintenance,",
        "Anti-slip / anti-tip base: wider footing and high-friction pad for stability in both states (especially when expanded)-",
        "Anti-slip / anti-tip base: wider footing and high-friction pad for stability in both states (especially when expanded)-",
        "Food-contact compliance materials: using food-grade elastomers aligned with FDA food-contact rules for rubber articles intended for repeated use (and) optionally LFGB-related compliance for the EU/Germany market)."
    ]);

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-orange-500 text-center mb-12">
                    The Selected Concept Idea (Concept 7)
                </h1>

                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <table className="w-full border">
                        <tbody>
                            {/* Images Row */}
                            <tr className="border-b">
                                <td className="px-6 py-6 w-32 text-orange-500 font-semibold align-top">Image</td>
                                <td className="pl-6 py-0">
                                    <div className="grid grid-cols-4 gap-0">
                                        {[1, 2, 3, 4].map((img) => (
                                            <div className="w-full h-full flex items-center justify-center border">
                                                <Image src="/images/project/mug.png" alt="Coffee" width={196} height={196} />
                                            </div>
                                        ))}
                                    </div>
                                </td>
                            </tr>

                            {/* Description Row */}
                            <tr className="border-b">
                                <td className="px-6 py-6 text-orange-500 font-semibold align-top">Description</td>
                                <td className="px-6 py-6">
                                    <p className="text-gray-700 leading-relaxed">{description}</p>
                                </td>
                            </tr>

                            {/* New Features Row */}
                            <tr>
                                <td className="px-6 py-6 text-orange-500 font-semibold align-top">New Features</td>
                                <td className="px-6 py-6">
                                    <ul className="space-y-3">
                                        {features.map((feature, idx) => (
                                            <li key={idx} className="flex gap-3">
                                                <span className="text-orange-500 flex-shrink-0">●</span>
                                                <span className="text-gray-700">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="flex justify-center gap-4 mt-8">
                    <Button
                        onClick={onBack}
                        variant="outline"
                        className="px-12 h-12 border-2 border-orange-300 text-gray-700 hover:bg-gray-50 font-semibold rounded-lg"
                    >
                        Back
                    </Button>
                    <Button
                        onClick={onSave}
                        variant="outline"
                        className="px-12 h-12 border-2 border-orange-300 text-gray-700 hover:bg-gray-50 font-semibold rounded-lg"
                    >
                        Save
                    </Button>
                    <Button
                        onClick={onSubmit}
                        className="px-12 h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg"
                    >
                        Submit
                    </Button>
                </div>
            </div>
        </div>
    );
};
