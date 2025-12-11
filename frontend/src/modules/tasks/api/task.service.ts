import { api } from "@/lib/api";
import type { CreateTaskDTO, PaginatedResponse, Task } from "../types";

const ENDPOINT = "/tasks/";

export const taskService = {
  getAll: (page = 1, limit = 10) => {
    return api.get<PaginatedResponse<Task>>(`${ENDPOINT}?page=${page}&limit=${limit}`);
  },

  create: (data: CreateTaskDTO) => {
    return api.post<Task>(ENDPOINT, data);
  },

  updateStatus: (id: number, isCompleted: boolean) => {
    return api.patch<Task>(`${ENDPOINT}${id}`, { is_completed: isCompleted });
  },

  delete: (id: number) => {
    return api.delete<void>(`${ENDPOINT}${id}`);
  },
};
