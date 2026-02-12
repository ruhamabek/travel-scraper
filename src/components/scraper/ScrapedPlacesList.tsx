import { Trash2 } from "lucide-react";
import type { Place } from "@/data/types";
import { CATEGORY_LABELS, BUDGET_LABELS } from "@/data/types";

interface ScrapedPlacesListProps {
	places: Place[];
	onDelete: (id: string) => void;
}

export function ScrapedPlacesList({ places, onDelete }: ScrapedPlacesListProps) {
	return (
		<div className="bg-[#111118] border border-white/5 rounded-[20px] shadow-2xl">
			<div className="px-6 py-5 border-b border-white/5">
				<h2 className="text-[1.1rem] font-bold m-0 text-white">
					Scraped Places ({places.length})
				</h2>
			</div>

			{places.length === 0 ? (
				<p className="p-10 text-center text-[#6b6b85] text-sm">
					No dynamically scraped places yet. Scrape a blog URL above and add
					your first place!
				</p>
			) : (
				<div className="flex flex-col">
					{places.map((place) => (
						<div
							key={place.id}
							className="flex items-center justify-between px-6 py-4 border-b border-white/5 last:border-b-0"
						>
							<div className="flex-1">
								<h4 className="text-base font-semibold m-0 mb-1 text-white">
									{place.name}
								</h4>
								<div className="flex flex-wrap gap-2">
									<span className="text-[0.65rem] bg-white/5 px-2 py-0.5 rounded-[4px] text-[#a0a0b8]">
										{CATEGORY_LABELS[place.category]}
									</span>
									<span className="text-[0.65rem] bg-white/5 px-2 py-0.5 rounded-[4px] text-[#a0a0b8]">
										{BUDGET_LABELS[place.budgetTier]}
									</span>
									<span className="text-[0.65rem] bg-white/5 px-2 py-0.5 rounded-[4px] text-[#a0a0b8]">
										{"⭐".repeat(place.stars)}
									</span>
									<span className="text-[0.65rem] bg-white/5 px-2 py-0.5 rounded-[4px] text-[#a0a0b8]">
										{place.sourceBlogs.join(", ")}
									</span>
								</div>
							</div>
							<button
								type="button"
								className="bg-red-500/10 text-red-500 border-none p-2 rounded-lg cursor-pointer transition-all hover:bg-red-500/20"
								onClick={() => onDelete(place.id)}
								title="Delete place"
							>
								<Trash2 size={14} />
							</button>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
