import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, type ChangeEvent, type KeyboardEvent } from "react";
import { taskService } from "../api/task.service";
import type { CreateTaskDTO } from "../types";
import { TASKS_QUERY_KEY } from "./use-tasks";
import { toast } from 'sonner';

export function useCreateTaskForm() {
	const [title, setTitle] = useState("");
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: (newTitle: string) => {
			const payload: CreateTaskDTO = {
				title: newTitle,
			};
			return taskService.create(payload);
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY });
			setTitle("");
			toast.success('Task created successfully!');
		},
		onError: (error) => {
			console.error("Failed to create task:", error);
			toast.error('Failed to create task. Please try again.');
		},
	});

	const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
		setTitle(e.target.value);
	};

	const handleSubmit = () => {
		if (!title.trim()) return;

		mutation.mutate(title);
	};

	const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Enter") {
			handleSubmit();
		}
	};

	return {
		title,
		isLoading: mutation.isPending,
		isValid: !!title.trim(),

		handleTitleChange,
		handleSubmit,
		handleKeyDown,
	};
}
