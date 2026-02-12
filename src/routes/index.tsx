import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";

import FilterBar from "@/components/FilterBar";
import MarkdownPreview from "@/components/MarkdownPreview";
import PlaceGrid from "@/components/PlaceGrid";
import { buildMarkdown } from "@/data/generate-markdown";
import { places as hardcodedPlaces } from "@/data/places";
import { getScrapedPlaces } from "@/data/place-storage";
import type { FilterState, Place } from "@/data/types";
import { FileText } from "lucide-react";

export const Route = createFileRoute("/")({ component: App });

const DEFAULT_FILTERS: FilterState = {
	categories: [],
	budgetTiers: [],
	minStars: 1,
	proximityLevels: [],
};

function App() {
	const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
	const [showMarkdown, setShowMarkdown] = useState(false);
	const [allPlaces, setAllPlaces] = useState<Place[]>(hardcodedPlaces);

	const loadScrapedPlaces = useCallback(async () => {
		try {
			const scraped = await getScrapedPlaces();
			if (scraped && scraped.length > 0) {
				setAllPlaces([...hardcodedPlaces, ...scraped]);
			}
		} catch (err) {
			console.error("Failed to load scraped places:", err);
		}
	}, []);

	useEffect(() => {
		loadScrapedPlaces();
	}, [loadScrapedPlaces]);

	const filteredPlaces = useMemo(() => {
		return allPlaces.filter((place) => {
			if (
				filters.categories.length > 0 &&
				!filters.categories.includes(place.category)
			) {
				return false;
			}
			if (
				filters.budgetTiers.length > 0 &&
				!filters.budgetTiers.includes(place.budgetTier)
			) {
				return false;
			}
			if (place.stars < filters.minStars) {
				return false;
			}
			if (
				filters.proximityLevels.length > 0 &&
				!filters.proximityLevels.includes(place.proximityToAirport)
			) {
				return false;
			}
			return true;
		});
	}, [filters, allPlaces]);

	const markdownOutput = useMemo(() => {
		return buildMarkdown(filteredPlaces);
	}, [filteredPlaces]);

	return (
		<main className="min-h-[calc(100vh-72px)]">
			<div className="max-w-[1600px] mx-auto p-6 grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-7">
				<aside className="lg:sticky lg:top-[96px] h-fit lg:max-h-[calc(100vh-120px)] lg:overflow-y-auto flex flex-col gap-4">
					<FilterBar
						filters={filters}
						onFiltersChange={setFilters}
						totalResults={filteredPlaces.length}
					/>
					<button
						type="button"
						className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl border-none bg-linear-to-br from-[#b8860b] to-[#d4a017] text-[#0a0a0f] text-sm font-bold cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(212,160,23,0.3)] active:translate-y-0 relative overflow-hidden group"
						onClick={() => setShowMarkdown(true)}
					>
						<div className="absolute inset-0 bg-linear-to-br from-white/15 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
						<FileText size={20} />
						<span>Generate Markdown</span>
						<span className="text-[0.7rem] font-semibold px-2 py-0.5 rounded-full bg-black/20 text-[#0a0a0f]/80">
							{filteredPlaces.length} places
						</span>
					</button>
				</aside>
				<section className="min-w-0">
					<PlaceGrid places={filteredPlaces} />
				</section>
			</div>

			<MarkdownPreview
				markdown={markdownOutput}
				isOpen={showMarkdown}
				onClose={() => setShowMarkdown(false)}
			/>
		</main>
	);
}
