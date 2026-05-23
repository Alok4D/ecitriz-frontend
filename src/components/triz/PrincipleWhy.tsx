export default function PrincipleWhy({
  reasons,
}: {
  reasons: string[];
}) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-orange-500">
        Why this principle creates innovation?
      </h2>

      <ul className="list-decimal pl-6 mt-4 space-y-2">
        {reasons.map((reason, index) => (
          <li key={index}>{reason}</li>
        ))}
      </ul>
    </div>
  );
}
