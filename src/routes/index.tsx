import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import FilterBar from "@/components/FilterBar";
import MarkdownPreview from "@/components/MarkdownPreview";
import PlaceGrid from "@/components/PlaceGrid";
import { buildMarkdown } from "@/data/generate-markdown";
import { places } from "@/data/places";
import type { FilterState } from "@/data/types";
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

	const filteredPlaces = useMemo(() => {
		return places.filter((place) => {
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
	}, [filters]);

	const markdownOutput = useMemo(() => {
		return buildMarkdown(filteredPlaces);
	}, [filteredPlaces]);

	return (
		<main className="app-main">
			<div className="app-layout">
				<aside className="app-sidebar">
					<FilterBar
						filters={filters}
						onFiltersChange={setFilters}
						totalResults={filteredPlaces.length}
					/>
					<button
						type="button"
						className="generate-btn"
						onClick={() => setShowMarkdown(true)}
					>
						<FileText size={20} />
						<span>Generate Markdown</span>
						<span className="generate-btn-count">
							{filteredPlaces.length} places
						</span>
					</button>
				</aside>
				<section className="app-content">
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
