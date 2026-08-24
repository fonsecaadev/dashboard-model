export function formatPercent(value: number) {
  return `${Math.round(value)}%`;
}

export function getCompletionRate(completedTasks: number, totalTasks: number) {
  if (!totalTasks) return 0;
  return (completedTasks / totalTasks) * 100;
}

