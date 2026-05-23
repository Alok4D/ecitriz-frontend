
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const data = [
    {
        id: 1,
        conflict: "Heat retention vs light weight",
        improving: "#15. Duration of action by moving object",
        worsening: "#1. Weight of moving object",
        principles: [
            "5. Merging / Consolidation",
            "19. Periodic action",
            "34. Discarding & Recovering",
            "32. Porous materials",
        ],
    },
    {
        id: 2,
        conflict: "Leak proof vs easy to clean",
        improving: "#27. Reliability",
        worsening: "#33. Ease of operation",
        principles: [
            "27. Cheap short-living object",
            "40. Composite matrix",
            "17. Another dimension",
        ],
    },
];

export default function UnknownTrizPrinciples({
    onNext,
    onBack,
}: {
    onNext: (selectedPrinciples: string[]) => void;
    onBack: () => void;
}) {
    const [selected, setSelected] = useState<string[]>([]);

    const toggle = (value: string) => {
        setSelected((prev) =>
            prev.includes(value)
                ? prev.filter((v) => v !== value)
                : [...prev, value]
        );
    };

    return (
        <div className="min-h-screen bg-white px-4 py-10">
            <div className="mx-auto max-w-6xl">
                <h1 className="mb-8 text-center text-2xl font-semibold text-orange-500">
                    TRIZ Principles
                </h1>

                {/* Table */}
                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full border-collapse text-sm">
                        <thead className="bg-orange-50 text-orange-600">
                            <tr>
                                <th className="border p-3">No.</th>
                                <th className="border p-3">Feature Conflict</th>
                                <th className="border p-3 bg-green-50">Improving Parameters</th>
                                <th className="border p-3 bg-red-50">Worsening Parameters</th>
                                <th className="border p-3">TRIZ Principles</th>
                                <th className="border p-3">Selection</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((row) => (
                                <tr key={row.id} className="align-top">
                                    <td className="border p-3 text-center">{row.id}</td>
                                    <td className="border p-3">{row.conflict}</td>
                                    <td className="border p-3 bg-green-50">{row.improving}</td>
                                    <td className="border p-3 bg-red-50">{row.worsening}</td>
                                    <td className="border p-3">
                                        <ul className="space-y-1">
                                            {row.principles.map((p) => (
                                                <li key={p}>{p}</li>
                                            ))}
                                        </ul>
                                    </td>
                                    <td className="border p-3">
                                        <div className="flex flex-col gap-2">
                                            {row.principles.map((p) => (
                                                <Checkbox
                                                    key={p}
                                                    checked={selected.includes(p)}
                                                    onCheckedChange={() => toggle(p)}
                                                />
                                            ))}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Selected Summary */}
                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    <div className="rounded-xl border p-4">
                        <h3 className="mb-3 font-semibold text-orange-500">Common Principles</h3>
                        <ul className="list-disc pl-5 text-sm">
                            {selected.slice(0, 4).map((p) => (
                                <li key={p}>{p}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="rounded-xl border p-4">
                        <h3 className="mb-3 font-semibold text-orange-500">
                            Others Selected Principles
                        </h3>
                        <ul className="list-disc pl-5 text-sm">
                            {selected.slice(4).map((p) => (
                                <li key={p}>{p}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-10 flex justify-center">
                    <Button
                        className="h-12 rounded-xl bg-orange-500 px-8 text-white hover:bg-orange-600"
                        onClick={() => onNext(selected)}
                    >
                        Generate New Concept Ideas using The Identified Principles
                    </Button>
                </div>
            </div>
        </div>
    );
}