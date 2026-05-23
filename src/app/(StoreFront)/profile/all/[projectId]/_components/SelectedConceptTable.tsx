import Image from "next/image";
import Link from "next/link";

export default function SelectedConceptTable() {
    const images = ["/images/project/mug.png", "/images/project/mug.png", "/images/project/mug.png", "/images/project/mug.png"];
    const description =
        "This concept is a coffee mug with a variable-capacity base. Instead of a single fixed internal volume, the mug features a flexible bellows chamber integrated into its lower body...";
    const features = [
        "Adjustable capacity (expand/collapse): the bellows chamber increases/decreases internal volume on demand.",
        "Two-state locking: a mechanical lock holds the mug safely in collapsed or expanded mode.",
        "Air/pressure management valve: makes expansion smooth and prevents unwanted reverse flow effects.",
        "Leak-proof sealing interfaces: gaskets + clamped flange joints around the bellows.",
        "Thermal protection option: double-wall insulation to reduce heat transfer.",
    ];

    return (
        <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-orange-600">
                The Selected Concept Idea (Concept 7)
            </h2>

            <div className="overflow-hidden rounded-xl border bg-white">
                <table className="w-full border-collapse text-sm">
                    <tbody>
                        <tr className="border-b">
                            <td className="w-[170px] px-6 py-6 align-top font-medium text-orange-600">
                                Image
                            </td>
                            <td className="p-0">
                                <div className="grid grid-cols-2 sm:grid-cols-4">
                                    {images.map((src, i) => (
                                        <div key={i} className="border bg-white p-3">
                                            <Image
                                                src={src}
                                                alt="concept"
                                                width={220}
                                                height={180}
                                                className="mx-auto h-[110px] w-full object-contain sm:h-[130px]"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </td>
                        </tr>

                        <tr className="border-b bg-blue-50/60">
                            <td className="px-6 py-6 align-top font-medium text-orange-600">
                                Description
                            </td>
                            <td className="px-6 py-6 text-gray-700 leading-relaxed">
                                {description}
                            </td>
                        </tr>

                        <tr>
                            <td className="px-6 py-6 align-top font-medium text-orange-600">
                                New Features
                            </td>
                            <td className="px-6 py-6">
                                <ul className="space-y-4">
                                    {features.map((f, idx) => (
                                        <li key={idx} className="flex gap-3 text-gray-700">
                                            <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-orange-500" />
                                            <span>{f}</span>
                                        </li>
                                    ))}
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

                {/* bottom buttons like screenshot */}
                <div className="flex items-center justify-between px-6 py-6">
                    <Link href='/project/create?type=known-parameter'>
                        <button className="h-11 w-[140px] rounded-md border border-orange-400 text-orange-600 hover:bg-orange-50">
                            Edit
                        </button>
                    </Link>

                    <button className="h-11 w-[160px] rounded-md bg-orange-500 text-white hover:bg-orange-600">
                        Download
                    </button>
                </div>
            </div>
        </section>
    );
}
