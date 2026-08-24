type InsightPanelProps = {
  title: string;
  primary: string;
  secondary: string;
};

function InsightPanel({ title, primary, secondary }: InsightPanelProps) {
  return (
    <article className="insight-panel">
      <span>{title}</span>
      <strong>{primary}</strong>
      <p>{secondary}</p>
    </article>
  );
}

export default InsightPanel;

