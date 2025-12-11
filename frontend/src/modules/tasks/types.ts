export interface Task {
  id: number;
  title: string;
  is_completed: boolean;
  created_at: string;
}

export interface PaginatedResponse<T> {
  info: {
    total: number;
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: T[];
}

export interface CreateTaskDTO {
  title: string;
}
