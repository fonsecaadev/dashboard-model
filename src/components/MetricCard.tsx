export type MetricCardTone = 'blue' | 'green' | 'amber';

type MetricCardProps = {
  label: string;
  value: string;
  tone?: MetricCardTone;
};

function MetricCard({ label, value, tone = 'blue' }: MetricCardProps) {
  return (
    <article className={`metric-card metric-card-${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

export default MetricCard;

