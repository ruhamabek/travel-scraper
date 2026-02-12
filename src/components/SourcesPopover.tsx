import { ExternalLink, Globe, X, MapPin } from "lucide-react";
import { useEffect, useRef } from "react";
import type { SourceMapping } from "@/data/place-storage";
import { ScrollArea } from "@/components/ui/ScrollArea";

interface SourcesPopoverProps {
	sourceMappings: SourceMapping[];
	isOpen: boolean;
	onClose: () => void;
}

export default function SourcesPopover({
	sourceMappings,
	isOpen,
	onClose,
}: SourcesPopoverProps) {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!isOpen) return;
		const handleClickOutside = (e: MouseEvent) => {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				onClose();
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	return (
		<div 
			ref={ref}
			className="absolute top-[calc(100%+12px)] right-0 w-[360px] bg-[#1e1e2a] border border-white/10 rounded-2xl shadow-2xl p-5 z-50 animate-in fade-in slide-in-from-bottom-2 duration-300"
		>
			<div className="flex items-center justify-between mb-4">
				<h3 className="text-[1.1rem] font-bold m-0 text-white">Research Sources</h3>
				<button 
					type="button" 
					onClick={onClose}
					className="w-9 h-9 rounded-lg border border-white/10 bg-white/5 text-gray-400 flex items-center justify-center transition-all hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400 cursor-pointer"
				>
					<X size={14} />
				</button>
			</div>

			<p className="text-sm text-gray-400 mb-4">
				Detailed library of research documents and travel guides used:
			</p>
		 
			<ScrollArea className="h-[400px] pr-3">
				<div className="flex flex-col gap-3">
				{sourceMappings.map((mapping) => {
					let displayTitle = mapping.url || "Unknown Source";
					let displayHostname = "";
					
					if (mapping.url) {
						try {
							const url = new URL(mapping.url);
							displayHostname = url.hostname.replace("www.", "");
							const pathSegment = url.pathname
								.split("/")
								.filter(Boolean)
								.pop();
							
							if (pathSegment) {
								displayTitle = pathSegment
									.replace(/-/g, " ")
									.replace(/\b\w/g, (c) => c.toUpperCase());
							} else {
								displayTitle = displayHostname;
							}
						} catch {
							<p>Mapping already set.</p>
						}
					}

					return (
						<div 
							key={mapping.url} 
							className="flex flex-col bg-white/5 border border-white/10 rounded-xl overflow-hidden transition-colors hover:border-[#facc15]/30"
						>
							<a
								href={mapping.url}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-start gap-3 p-3 no-underline transition-colors hover:bg-white/10 group w-full"
								title={mapping.url}
							>
								<div className="w-8 h-8 rounded-lg bg-[#d4a017]/10 flex items-center justify-center text-[#facc15] shrink-0 mt-0.5">
									<Globe size={16} />
								</div>
								<div className="flex flex-col gap-1 overflow-hidden flex-1 min-w-0">
									<span className="text-white text-[0.9rem] font-semibold leading-tight group-hover:text-[#facc15] transition-colors wrap-break-word">
										{displayTitle}
									</span>
									<span className="text-xs text-blue-400 break-all hover:underline leading-tight">
										{mapping.url || "No URL provided"}
									</span>
								</div>
								<ExternalLink size={14} className="ml-auto text-blue-400 opacity-70 transition-all group-hover:opacity-100 group-hover:text-[#facc15] shrink-0 mt-1" />
							</a>
							
							<div className="p-3 pt-2 border-t border-dashed border-white/10 bg-black/10">
								<div className="flex items-center gap-1.5 text-[0.6rem] text-gray-400 uppercase tracking-wider mb-1.5">
									<MapPin size={10} />
									<span>Contributed to {mapping.places.length} places:</span>
								</div>
								<div className="flex flex-wrap gap-1">
									{mapping.places.map(placeName => (
										<span 
											key={placeName} 
											className="text-[0.65rem] bg-[#d4a017]/10 text-[#facc15] px-1.5 py-0.5 rounded-[4px] whitespace-nowrap"
										>
											{placeName}
										</span>
									))}
								</div>
							</div>
						</div>
					);
				})}
				</div>
			</ScrollArea>
		</div>
	);
}
