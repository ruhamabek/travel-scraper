import * as React from "react";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
	className?: string;
	children: React.ReactNode;
}

export function ScrollArea({ className, children, ...props }: ScrollAreaProps) {
	return (
		<div
			className={cn("relative overflow-hidden", className)}
			{...props}
		>
			<div className="h-full w-full rounded-[inherit] overflow-y-auto overflow-x-hidden p-1 custom-scrollbar">
				{children}
			</div>
		</div>
	);
}
