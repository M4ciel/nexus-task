import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Plus } from "lucide-react";
import { useCreateTaskForm } from "../hooks/use-create-task-form";

export function CreateTaskForm() {
	const {
		title,
		isLoading,
		isValid,
		handleTitleChange,
		handleSubmit,
		handleKeyDown,
	} = useCreateTaskForm();

	return (
		<div className="flex w-full items-center space-x-2 mb-6">
			<Input
				type="text"
				placeholder="What needs to be done next?"
				value={title}
				onChange={handleTitleChange}
				onKeyDown={handleKeyDown}
				disabled={isLoading}
				className="flex-1"
			/>

			<Button onClick={handleSubmit} disabled={isLoading || !isValid}>
				{isLoading ? (
					<>
						<Loader2 className="mr-2 h-4 w-4 animate-spin" />
						Saving
					</>
				) : (
					<>
						<Plus className="mr-2 h-4 w-4" />
						Add Task
					</>
				)}
			</Button>
		</div>
	);
}
