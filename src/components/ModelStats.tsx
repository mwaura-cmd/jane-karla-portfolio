import { measurementLabels, model } from '../data/modelData';

export function ModelStats({ className = '' }: { className?: string }) {
  const stats = Object.entries(measurementLabels).flatMap(([key, label]) => {
    const value = model.measurements[key as keyof typeof model.measurements]?.trim();
    return value ? [{ label, value }] : [];
  });

  if (!stats.length) return null;
  return (
    <dl className={`model-stats ${className}`}>
      {stats.map(({ label, value }) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}
