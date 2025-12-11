import { CalendarDays, Loader2, Trash2 } from "lucide-react";
import type { Task } from "../types";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

interface TaskListTableProps {
	tasks: Task[];
	isLoading: boolean;
	onToggle: (id: number, isCompleted: boolean) => void;
	onDelete: (id: number) => void;
	isDeletingId?: number | null;
}

export function TaskListTable({
	tasks,
	isLoading,
	onToggle,
	onDelete,
}: TaskListTableProps) {
	const formatDate = (dateString: string) => {
		return new Intl.DateTimeFormat("en-US", {
			month: "short",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		}).format(new Date(dateString));
	};

	if (isLoading) {
		return (
			<div className="flex justify-center items-center h-40 text-slate-500">
				<Loader2 className="h-8 w-8 animate-spin mr-2" />
				Loading tasks...
			</div>
		);
	}

	if (tasks.length === 0) {
		return (
			<div className="text-center py-12 border rounded-md border-dashed border-slate-300">
				<p className="text-slate-500 text-lg">No tasks found.</p>
				<p className="text-slate-400 text-sm">
					Start by adding a new task above!
				</p>
			</div>
		);
	}

	return (
		<div className="rounded-md border shadow-sm bg-white">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead className="w-[50px]">Done</TableHead>
						<TableHead>Task</TableHead>
						<TableHead>Status</TableHead>
						<TableHead className="text-right">Created At</TableHead>
						<TableHead className="w-[50px]"></TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{tasks.map((task) => (
						<TableRow
							key={task.id}
							className="group hover:bg-slate-50 transition-colors"
						>
							<TableCell>
								<Checkbox
									checked={task.is_completed}
									onCheckedChange={(checked) =>
										onToggle(task.id, checked as boolean)
									}
								/>
							</TableCell>

							<TableCell
								className={
									task.is_completed
										? "line-through text-slate-400 font-medium"
										: "font-medium text-slate-700"
								}
							>
								{task.title}
							</TableCell>

							<TableCell>
								{task.is_completed ? (
									<Badge
										variant="secondary"
										className="bg-green-100 text-green-700 hover:bg-green-100"
									>
										Done
									</Badge>
								) : (
									<Badge
										variant="outline"
										className="text-blue-600 border-blue-200"
									>
										Open
									</Badge>
								)}
							</TableCell>

							<TableCell className="text-right text-slate-500 text-xs">
								<div className="flex items-center justify-end gap-1">
									<CalendarDays className="h-3 w-3" />
									{formatDate(task.created_at)}
								</div>
							</TableCell>

							<TableCell>
								<Button
									variant="ghost"
									size="icon"
									className="text-slate-400 hover:text-red-600 hover:bg-red-50"
									onClick={() => onDelete(task.id)}
								>
									<Trash2 className="h-4 w-4" />
								</Button>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
}
