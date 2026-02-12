import type { Place } from "@/data/types";
import PlaceCard from "./PlaceCard";

interface PlaceGridProps {
	places: Place[];
}

export default function PlaceGrid({ places }: PlaceGridProps) {
	if (places.length === 0) {
		return (
			<div className="col-span-full flex flex-col items-center justify-center py-20 px-10 text-center">
				<div className="text-5xl mb-4 opacity-60">🔍</div>
				<h3 className="text-xl font-semibold m-0 mb-2 text-[#f1f1f4]">No places found</h3>
				<p className="text-sm text-[#6b6b85] m-0">
					Try adjusting your filters to discover more places in Addis Ababa.
				</p>
			</div>
		);
	}

	return (
		<div className="grid grid-cols-[repeat(auto-fill,minmax(360px,1fr))] gap-5">
			{places.map((place) => (
				<PlaceCard key={place.id} place={place} />
			))}
		</div>
	);
}
