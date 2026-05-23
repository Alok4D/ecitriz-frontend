export default function ProfileHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-6 rounded-lg bg-white p-6 shadow-sm">
      <h1 className="text-xl font-semibold text-orange-600">{title}</h1>
      {subtitle ? <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p> : null}
    </div>
  );
}
