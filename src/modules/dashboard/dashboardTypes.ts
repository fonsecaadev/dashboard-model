export type User = {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
};

export type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export type DashboardData = {
  users: User[];
  todos: Todo[];
};

export type UserMetric = {
  id: number;
  name: string;
  company: string;
  email: string;
  totalTasks: number;
  completedTasks: number;
  openTasks: number;
  completionRate: number;
};

