import { TaskPage } from "@/modules/tasks";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: TaskPage,
});
