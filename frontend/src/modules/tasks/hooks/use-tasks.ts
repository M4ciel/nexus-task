import {
	keepPreviousData,
	useMutation,
	useQuery,
	useQueryClient,
} from "@tanstack/react-query";
import { taskService } from "../api/task.service";
import { toast } from "sonner";
import { useEffect, useState } from "react";

export const TASKS_QUERY_KEY = ["tasks"];

export function useTasks() {
	const queryClient = useQueryClient();

	const [page, setPage] = useState(1);
	const [limit, setLimit] = useState(10);

	const query = useQuery({
		queryKey: [...TASKS_QUERY_KEY, page],
		queryFn: () => taskService.getAll(page, limit),
		placeholderData: keepPreviousData,
	});

	useEffect(() => {
		if (!query.isPlaceholderData && query.data?.info) {
			const { pages } = query.data.info;

			if (page > pages && pages > 0) {
				setPage(pages);
			}
		}
	}, [query.data, query.isPlaceholderData, page]);

	const invalidateTasks = () => {
		queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY });
	};

	const toggleMutation = useMutation({
		mutationFn: ({ id, isCompleted }: { id: number; isCompleted: boolean }) =>
			taskService.updateStatus(id, isCompleted),
		onSuccess: (_, variables) => {
			invalidateTasks();
			if (variables.isCompleted) {
				toast.success("Task completed! Great job! 🎉");
			} else {
				toast.info("Task reopened.");
			}
		},
		onError: () => {
			toast.error("Failed to update task status.");
		},
	});

	const deleteMutation = useMutation({
		mutationFn: taskService.delete,
		onSuccess: () => {
			invalidateTasks();
			toast.success("Task deleted successfully.");
		},
		onError: () => {
			toast.error("Could not delete the task.");
		},
	});

	return {
		data: query.data,
		tasks: query.data?.results ?? [],
		info: query.data?.info,

		isLoading: query.isLoading,
		isError: query.isError,
		isPlaceholderData: query.isPlaceholderData,

		page,
		setPage,
		limit,
		setLimit,

		toggleTask: (id: number, isCompleted: boolean) =>
			toggleMutation.mutate({ id, isCompleted }),
		deleteTask: (id: number) => deleteMutation.mutate(id),

		isToggling: toggleMutation.isPending,
		isDeleting: deleteMutation.isPending,
	};
}
