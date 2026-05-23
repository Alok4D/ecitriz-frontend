export default function ImagePromptsTable() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-orange-600">
        Final List Of Image prompts
      </h2>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[900px] w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="px-4 py-3 text-left font-medium text-orange-600">#C</th>
                <th className="px-4 py-3 text-left font-medium text-orange-600">Triz Principle</th>
                <th className="px-4 py-3 text-left font-medium text-orange-600">
                  Generated Image prompts
                </th>
              </tr>
            </thead>

            <tbody>
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="border-b">
                  <td className="px-4 py-4 align-top">C1</td>
                  <td className="px-4 py-4 align-top">Inflatable Double-Wall Volume Cup</td>
                  <td className="px-4 py-4 text-gray-700">
                    Photorealistic product render of a modern white ceramic coffee mug on a clean studio background,
                    cutaway cross-section showing a sealed inflatable TPU air bladder embedded inside the double-wall
                    of the mug. Show two states side-by-side...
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
