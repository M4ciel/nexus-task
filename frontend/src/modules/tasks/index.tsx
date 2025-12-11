import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { useTasks } from "./hooks/use-tasks";
import { Badge } from "@/components/ui/badge";
import { TaskListTable } from "./components/task-list-table";
import { CreateTaskForm } from "./components/create-task-form";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function TaskPage() {
	const {
		tasks,
		info,
		page,
		setPage,
		isLoading,
		isPlaceholderData,
		toggleTask,
		deleteTask,
	} = useTasks();

	return (
		<div className="h-full flex flex-col justify-center">
			<Card className="w-full max-w-4xl mx-auto shadow-xl border-slate-200 flex flex-col h-full max-h-full">
				<CardHeader className="pb-4 border-b border-slate-100 bg-white rounded-t-xl shrink-0">
					<div className="flex items-center justify-between">
						<div>
							<CardTitle className="text-3xl font-bold text-slate-800 tracking-tight">
								NexusTask
							</CardTitle>
							<CardDescription className="text-slate-500 mt-1">
								Enterprise Task Management System
							</CardDescription>
						</div>
						<Badge variant="secondary" className="px-3 py-1">
							Module: Tasks
						</Badge>
					</div>
				</CardHeader>

				<CardContent className="flex-1 overflow-y-auto p-6 space-y-6 min-h-0">
					<CreateTaskForm />

					<TaskListTable
						tasks={tasks}
						isLoading={isLoading}
						onToggle={toggleTask}
						onDelete={deleteTask}
					/>
				</CardContent>

				<CardFooter className="flex justify-between items-center border-t p-4 bg-slate-50/50 shrink-0 rounded-b-xl">
					<div className="text-sm text-slate-500">
						Page {page} of {info?.pages || 1} ({info?.total || 0} items)
					</div>

					<div className="flex gap-2">
						<Button
							variant="outline"
							size="sm"
							onClick={() => setPage((old) => Math.max(old - 1, 1))}
							disabled={page === 1 || isLoading}
						>
							<ChevronLeft className="h-4 w-4 mr-1" />
							Prev
						</Button>

						<Button
							variant="outline"
							size="sm"
							onClick={() => {
								if (!isPlaceholderData && info?.next) {
									setPage((old) => old + 1);
								}
							}}
							disabled={!info?.next || isPlaceholderData || isLoading}
						>
							Next
							<ChevronRight className="h-4 w-4 ml-1" />
						</Button>
					</div>
				</CardFooter>
			</Card>
		</div>
	);
}
