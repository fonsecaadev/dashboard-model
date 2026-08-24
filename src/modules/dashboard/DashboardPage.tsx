import { useEffect, useMemo, useState } from 'react';
import InsightPanel from '../../components/InsightPanel';
import MetricCard from '../../components/MetricCard';
import { fetchDashboardData } from './dashboardApi';
import type { DashboardData, UserMetric } from './dashboardTypes';
import { formatPercent, getCompletionRate } from './dashboardUtils';

function DashboardPage() {
  const [data, setData] = useState<DashboardData>({ users: [], todos: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshIndex, setRefreshIndex] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDashboard() {
      setIsLoading(true);
      setError(null);

      try {
        const dashboardData = await fetchDashboardData(controller.signal);
        setData(dashboardData);
      } catch (requestError) {
        if (requestError instanceof DOMException && requestError.name === 'AbortError') return;
        setError(requestError instanceof Error ? requestError.message : 'Could not load dashboard data.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadDashboard();

    return () => controller.abort();
  }, [refreshIndex]);

  const metrics = useMemo(() => {
    const userMetrics: UserMetric[] = data.users.map((user) => {
      const userTodos = data.todos.filter((todo) => todo.userId === user.id);
      const completedTasks = userTodos.filter((todo) => todo.completed).length;
      const totalTasks = userTodos.length;

      return {
        id: user.id,
        name: user.name,
        company: user.company.name,
        email: user.email,
        totalTasks,
        completedTasks,
        openTasks: totalTasks - completedTasks,
        completionRate: getCompletionRate(completedTasks, totalTasks),
      };
    });

    const totalTasks = data.todos.length;
    const completedTasks = data.todos.filter((todo) => todo.completed).length;
    const openTasks = totalTasks - completedTasks;
    const completionRate = getCompletionRate(completedTasks, totalTasks);

    const bestPerformer = [...userMetrics].sort((a, b) => b.completionRate - a.completionRate)[0];
    const mostOverloaded = [...userMetrics].sort((a, b) => b.openTasks - a.openTasks)[0];

    return {
      totalTasks,
      completedTasks,
      openTasks,
      completionRate,
      bestPerformer,
      mostOverloaded,
      userMetrics: userMetrics.sort((a, b) => b.openTasks - a.openTasks),
    };
  }, [data]);

  const updatedAt = useMemo(() => new Intl.DateTimeFormat('en', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date()), [data]);

  return (
    <main className="page">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">JSONPlaceholder operations sample</p>
          <h1>Task Health Dashboard</h1>
        </div>

        <div className="header-actions">
          <span className="timestamp">Updated {updatedAt}</span>
          <button className="refresh-button" type="button" onClick={() => setRefreshIndex((value) => value + 1)}>
            Refresh
          </button>
        </div>
      </header>

      {error ? (
        <section className="status-panel error-panel">
          <h2>Data source unavailable</h2>
          <p>{error}</p>
          <button className="refresh-button" type="button" onClick={() => setRefreshIndex((value) => value + 1)}>
            Try again
          </button>
        </section>
      ) : (
        <>
          <section className="metric-grid" aria-label="Dashboard metrics">
            <MetricCard label="Total tasks" value={isLoading ? '...' : metrics.totalTasks.toString()} />
            <MetricCard label="Completed" value={isLoading ? '...' : metrics.completedTasks.toString()} tone="green" />
            <MetricCard label="Completion rate" value={isLoading ? '...' : formatPercent(metrics.completionRate)} />
            <MetricCard label="Open tasks" value={isLoading ? '...' : metrics.openTasks.toString()} tone="amber" />
          </section>

          <section className="insight-grid">
            <InsightPanel
              title="Best completion rate"
              primary={isLoading ? 'Loading' : metrics.bestPerformer?.name || 'No data'}
              secondary={isLoading ? 'Waiting for API' : metrics.bestPerformer ? `${formatPercent(metrics.bestPerformer.completionRate)} complete` : 'No users found'}
            />
            <InsightPanel
              title="Most open tasks"
              primary={isLoading ? 'Loading' : metrics.mostOverloaded?.name || 'No data'}
              secondary={isLoading ? 'Waiting for API' : metrics.mostOverloaded ? `${metrics.mostOverloaded.openTasks} tasks still open` : 'No users found'}
            />
          </section>

          <section className="table-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">User workload</p>
                <h2>Performance by collaborator</h2>
              </div>
            </div>

            {isLoading ? (
              <div className="status-panel">Loading dashboard data...</div>
            ) : metrics.userMetrics.length ? (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Company</th>
                      <th>Total</th>
                      <th>Completed</th>
                      <th>Open</th>
                      <th>Completion</th>
                    </tr>
                  </thead>
                  <tbody>
                    {metrics.userMetrics.map((user) => (
                      <tr key={user.id}>
                        <td>
                          <strong>{user.name}</strong>
                          <span>{user.email.toLowerCase()}</span>
                        </td>
                        <td>{user.company}</td>
                        <td>{user.totalTasks}</td>
                        <td>{user.completedTasks}</td>
                        <td>{user.openTasks}</td>
                        <td>
                          <div className="progress-cell">
                            <div className="progress-track" aria-hidden="true">
                              <span style={{ width: `${user.completionRate}%` }} />
                            </div>
                            <span>{formatPercent(user.completionRate)}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="status-panel">No task data returned by the mock API.</div>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default DashboardPage;

