import ProjectCommentBox from "./ProjectCommentBox";
import ProjectDetailsTable from "./ProjectDetailsTable";

interface ProjectDetailsViewProps {
    projectId: string;
}

export default function ProjectDetailsView({ projectId }: ProjectDetailsViewProps) {
    // replace with real API data later
    const data = {
        title: `The Selected Concept Idea (Concept ${projectId})`,
        images: ["/images/project/mug.png", "/images/project/mug.png", "/images/project/mug.png", "/images/project/mug.png"],
        description:
            "This concept is a coffee mug with a variable-capacity base. Instead of a single fixed internal volume, the mug features a flexible bellows chamber integrated into its lower body. The user can keep the mug compact by collapsing the bellows for a smaller drink, and expand it when more coffee is needed—without changing the rim size or requiring a larger mug.",
        features: [
            "Adjustable capacity (expand/collapse): the bellows chamber increases/decreases internal volume on demand.",
            "Two-state locking: a mechanical lock (twist ring / latch) holds the mug safely in collapsed or expanded mode.",
            "Air/pressure management valve: a small one-way/check-valve vent makes expansion smooth.",
            "Leak-proof sealing interfaces: gaskets + clamped flange joints keep the mug sealed.",
            "Thermal protection option: double-wall insulation to reduce heat transfer.",
        ],
        comment: "Write your comment here...",
    };

    return (
        <div className="space-y-10">
            {/* ✅ Second: The table section (same design as your other page) */}
            <ProjectDetailsTable
                title={data.title}
                images={data.images}
                description={data.description}
                features={data.features}
            />

            {/* ✅ FIRST: Comment box section */}
            <ProjectCommentBox defaultComment={data.comment} />
        </div>
    );
}
