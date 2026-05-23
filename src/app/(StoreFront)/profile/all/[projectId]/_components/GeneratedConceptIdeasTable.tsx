export function GeneratedConceptIdeasTable() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-orange-600">
        Final List Of Generated Concept Ideas
      </h2>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[900px] w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="px-4 py-3 text-left font-medium text-orange-600">#C</th>
                <th className="px-4 py-3 text-left font-medium text-orange-600">Idea</th>
              </tr>
            </thead>

            <tbody>
              {[1, 2, 3, 4].map((i) => (
                <tr key={i} className="border-b">
                  <td className="px-4 py-4 align-top">C1</td>
                  <td className="px-4 py-4 text-gray-700">
                    Coffee cup with an inflatable internal air chamber inside the walls that expands to increase
                    volume without adding weight, and deflates when not needed.
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
