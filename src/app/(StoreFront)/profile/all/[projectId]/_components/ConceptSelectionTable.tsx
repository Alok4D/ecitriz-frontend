export default function ConceptSelectionTable() {
  const concepts = ["Ref", "C1", "C2", "C3", "C4"];
  const rows = [
    { name: "Cri - 1", w: 30, values: [5, 5, 5, 5, 5] },
    { name: "Cri - 2", w: 30, values: [5, 5, 5, 5, 5] },
    { name: "Cri - 1", w: 30, values: [5, 5, 5, 5, 5] },
    { name: "Cri - 2", w: 30, values: [5, 5, 5, 5, 5] },
  ];

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-orange-600">Concept Selection</h2>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[1100px] w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="px-4 py-3 text-left font-medium text-orange-600" rowSpan={2}>
                  Criteria Selection
                </th>
                <th className="px-4 py-3 text-left font-medium text-orange-600" rowSpan={2}>
                  W/100
                </th>
                <th className="px-4 py-3 text-center font-medium text-orange-600" colSpan={concepts.length * 2}>
                  Concepts
                </th>
              </tr>

              <tr className="border-b">
                {concepts.map((c) => (
                  <th key={c} className="px-4 py-3 text-center font-medium text-orange-600" colSpan={2}>
                    {c}
                  </th>
                ))}
              </tr>

              <tr className="border-b bg-gray-50">
                <th className="px-4 py-2" />
                <th className="px-4 py-2" />
                {concepts.map((c) => (
                  <th key={c} className="px-4 py-2 text-center text-xs font-medium text-gray-700" colSpan={2}>
                    <div className="flex items-center justify-center gap-10">
                      <span>Rating /5</span>
                      <span>Wt. Score</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.map((r, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-blue-50/60" : "bg-white"}>
                  <td className="px-4 py-3 font-medium">{r.name}</td>
                  <td className="px-4 py-3 text-center">{r.w}</td>

                  {r.values.map((v, i) => (
                    <td key={i} className="px-4 py-3 text-center" colSpan={2}>
                      <div className="flex items-center justify-center gap-10">
                        <span className="text-red-500">{v}</span>
                        <span>150</span>
                      </div>
                    </td>
                  ))}
                </tr>
              ))}

              <tr className="bg-blue-50/60">
                <td className="px-4 py-3 font-medium">Total</td>
                <td className="px-4 py-3 text-center">100</td>
                {concepts.map((c) => (
                  <td key={c} className="px-4 py-3 text-center" colSpan={2}>
                    150
                  </td>
                ))}
              </tr>

              {/* Rank Row (orange) */}
              <tr className="bg-orange-500 text-white">
                <td className="px-4 py-4 text-center font-semibold" colSpan={2}>
                  Rank
                </td>
                {concepts.map((c, idx) => (
                  <td key={c} className="px-4 py-4 text-center text-lg font-semibold" colSpan={2}>
                    {[3, 4, 2, 1, 5][idx]}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
