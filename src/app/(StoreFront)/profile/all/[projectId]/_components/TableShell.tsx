export default function TableShell({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-orange-600">{title}</h2>
            <div className="overflow-x-auto rounded-lg border bg-white">
                {children}
            </div>
        </div>
    );
}
