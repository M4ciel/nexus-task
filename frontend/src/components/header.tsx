import { Link } from "@tanstack/react-router";

import { Bell, CheckSquare, Hexagon, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const navItems = [
	{
		to: "/",
		label: "Tasks",
		icon: CheckSquare,
	},
];

export default function Header() {
	return (
		<header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
			<div className="container mx-auto px-4 h-16 flex items-center justify-between">
				<div className="flex items-center gap-2 mr-8">
					<div className="bg-blue-600 p-1.5 rounded-lg">
						<Hexagon className="h-6 w-6 text-white fill-blue-600" />
					</div>
					<span className="text-xl font-bold bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
						NexusTask
					</span>
				</div>

				<nav className="hidden md:flex items-center gap-6 flex-1">
					{navItems.map((item) => (
						<Link
							key={item.to}
							to={item.to}
							className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors"
							activeProps={{
								className: "text-blue-600 font-bold",
							}}
							activeOptions={{ exact: true }}
						>
							<item.icon className="h-4 w-4" />
							{item.label}
						</Link>
					))}
				</nav>

				<div className="flex items-center gap-4">
					<Button variant="ghost" size="icon" className="text-slate-500">
						<Bell className="h-5 w-5" />
					</Button>

					<div className="flex items-center gap-3 pl-4 border-l border-slate-200">
						<div className="hidden md:block text-right">
							<p className="text-sm font-medium text-slate-700 leading-none">
								Admin User
							</p>
							<p className="text-xs text-slate-400 mt-1">admin@nexus.com</p>
						</div>
						<Avatar className="h-9 w-9 border-2 border-white shadow-sm cursor-pointer">
							<AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
							<AvatarFallback>AD</AvatarFallback>
						</Avatar>
					</div>

					<Button
						variant="ghost"
						size="icon"
						className="md:hidden text-slate-500"
					>
						<Menu className="h-6 w-6" />
					</Button>
				</div>
			</div>
		</header>
	);
}
