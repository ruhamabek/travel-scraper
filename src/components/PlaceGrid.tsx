import type { Place } from "@/data/types";
import PlaceCard from "./PlaceCard";

interface PlaceGridProps {
	places: Place[];
}

export default function PlaceGrid({ places }: PlaceGridProps) {
	if (places.length === 0) {
		return (
			<div className="empty-state">
				<div className="empty-state-icon">🔍</div>
				<h3 className="empty-state-title">No places found</h3>
				<p className="empty-state-text">
					Try adjusting your filters to discover more places in Addis Ababa.
				</p>
			</div>
		);
	}

	return (
		<div className="place-grid">
			{places.map((place) => (
				<PlaceCard key={place.id} place={place} />
			))}
		</div>
	);
}
