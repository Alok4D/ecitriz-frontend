export default function PrincipleMoves({ moves }: { moves: string[] }) {
  return (
    <ul className="list-disc pl-5 space-y-2">
      {moves.map((move, index) => (
        <li key={index}>{move}</li>
      ))}
    </ul>
  );
}
