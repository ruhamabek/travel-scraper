import { FileText, MapPin, Scan } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import SourcesPopover from "./SourcesPopover";
import { places as hardcodedPlaces } from "@/data/places";
import { getSourceMappings, type SourceMapping } from "@/data/place-storage";
import { Link } from "@tanstack/react-router";

export default function Header() {
	const [showSources, setShowSources] = useState(false);
	
	const initialMappings = useMemo(() => {
		const mapping: Record<string, string[]> = {};
		for (const place of hardcodedPlaces) {
			for (const src of place.sourceBlogs) {
				if (!mapping[src]) {
					mapping[src] = [];
				}
				if (!mapping[src].includes(place.name)) {
					mapping[src].push(place.name);
				}
			}
		}
		return Object.entries(mapping).map(([url, places]) => ({
			url,
			places: places.sort(),
		})).sort((a, b) => a.url.localeCompare(b.url));
	}, []);

	const [sourceMappings, setSourceMappings] = useState<SourceMapping[]>(initialMappings);

	const loadSources = useCallback(async () => {
		try {
			const mappings = await getSourceMappings();
			if (mappings && mappings.length > 0) {
				setSourceMappings(mappings);
			}
		} catch (err) {
			console.error("Failed to load source mappings:", err);
		}
	}, []);

	useEffect(() => {
		loadSources();
	}, [loadSources]);

	return (
		<header className="sticky top-0 z-50 h-[72px] bg-linear-to-br from-[#0a0a0f]/95 to-[#16161f]/95 backdrop-blur-[20px] border-b border-white/5">
			<div className="max-w-[1600px] mx-auto h-full px-6 flex items-center justify-between">
				<div className="flex items-center gap-3.5">
					<div className="w-[42px] h-[42px] rounded-xl bg-linear-to-br from-[#d4a017] to-[#16a34a] flex items-center justify-center text-white shadow-[0_4px_12px_rgba(212,160,23,0.25)]">
						<MapPin size={24} />
					</div>
					<div>
						<Link to="/" className="no-underline">
							<h1 className="text-xl font-bold m-0 bg-linear-to-br from-[#fde047] to-[#d4a017] bg-clip-text text-transparent tracking-[-0.02em]">
								Addis Ababa Travel Guide
							</h1>
						</Link>
						<p className="text-xs text-gray-400 m-0 font-normal">
							Curated travel data for AI prompt injection
						</p>
					</div>
				</div>
				<div className="flex items-center gap-4">
					<Link 
						to="/scrape" 
						className="flex items-center gap-2 text-[#a0a0b8] no-underline text-sm font-medium px-4 py-2 rounded-xl transition-all hover:bg-white/5 hover:text-[#f1f1f4]"
					>
						<Scan size={16} />
						<span>Scraper</span>
					</Link>
					<div className="relative">
						<button
							type="button"
							className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/5 text-[#a0a0b8] text-xs font-medium hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
							onClick={() => setShowSources((prev) => !prev)}
						>
							<FileText size={16} />
							<span>
								Scraped from {sourceMappings.length} source
								{sourceMappings.length !== 1 && "s"}
							</span>
						</button>
						<SourcesPopover
							sourceMappings={sourceMappings}
							isOpen={showSources}
							onClose={() => setShowSources(false)}
						/>
					</div>
				</div>
			</div>
		</header>
	);
}
