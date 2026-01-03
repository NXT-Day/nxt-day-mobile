export interface Profile {
  id: string;
  username: string;
  level: number;
  total_xp: number;
  avatar_url?: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Task {
  id: string;
  user_id: string;
  category_id: string;
  title: string;
  description?: string;
  due_date?: string;
  xp_value: number;
  completed: boolean;
  created_at: string;
}

export interface Group {
  id: string;
  name: string;
  created_by: string;
  created_at: string;
}

export interface CheckIn {
  id: string;
  task_id: string;
  user_id: string;
  checked_by: string;
  xp_earned: number;
  timestamp: string;
}