import {
	BUDGET_LABELS,
	CATEGORY_LABELS,
	PROXIMITY_LABELS,
	type Place,
} from "@/data/types";
import {
	Clock,
	Coffee,
	Landmark,
	MapPin,
	Moon,
	ShoppingBag,
	TreePine,
	Utensils,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
	food: <Utensils size={18} />,
	nightlife: <Moon size={18} />,
	parks: <TreePine size={18} />,
	cultural: <Landmark size={18} />,
	shopping: <ShoppingBag size={18} />,
	coffee: <Coffee size={18} />,
};

const CATEGORY_COLORS: Record<string, string> = {
	food: "text-amber-500 border-amber-500/20 bg-amber-500/10 group-hover:via-amber-500/5",
	nightlife: "text-purple-500 border-purple-500/20 bg-purple-500/10 group-hover:via-purple-500/5",
	parks: "text-green-500 border-green-500/20 bg-green-500/10 group-hover:via-green-500/5",
	cultural: "text-blue-500 border-blue-500/20 bg-blue-500/10 group-hover:via-blue-500/5",
	shopping: "text-pink-500 border-pink-500/20 bg-pink-500/10 group-hover:via-pink-500/5",
	coffee: "text-orange-800 border-orange-800/20 bg-orange-800/10 group-hover:via-orange-800/5",
};

const CATEGORY_GRADIENTS: Record<string, string> = {
	food: "from-amber-500",
	nightlife: "from-purple-500",
	parks: "from-green-500",
	cultural: "from-blue-500",
	shopping: "from-pink-500",
	coffee: "from-orange-800",
};

const BUDGET_STYLES: Record<string, string> = {
	luxury: "bg-[#facc15]/10 text-[#fde047] border border-[#facc15]/20",
	moderate: "bg-blue-500/10 text-blue-300 border border-blue-500/20",
	local: "bg-green-500/10 text-green-400 border border-green-500/20",
};

interface PlaceCardProps {
	place: Place;
}

export default function PlaceCard({ place }: PlaceCardProps) {
	return (
		<div className="group relative bg-[#16161f] border border-white/10 rounded-2xl p-6 flex flex-col gap-3.5 overflow-hidden transition-all duration-300 hover:bg-[#1c1c28] hover:border-white/20 hover:-translate-y-1 hover:shadow-2xl">
			{/* Top accent line */}
			<div className={`absolute top-0 left-0 right-0 h-[3px] opacity-70 transition-opacity bg-linear-to-r ${CATEGORY_GRADIENTS[place.category]} to-transparent group-hover:opacity-100`} />
			
			<div className="flex items-start justify-between">
				<div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${CATEGORY_COLORS[place.category].split(' ').slice(0, 3).join(' ')}`}>
					{CATEGORY_ICONS[place.category]}
				</div>
				<div className="flex gap-1.5 flex-wrap justify-end">
					<span className={`text-[0.65rem] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider whitespace-nowrap ${BUDGET_STYLES[place.budgetTier]}`}>
						{BUDGET_LABELS[place.budgetTier]}
					</span>
					<span className="text-[0.65rem] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider whitespace-nowrap bg-white/5 text-[#6b6b85] border border-white/10">
						{CATEGORY_LABELS[place.category]}
					</span>
				</div>
			</div>

			<h3 className="text-lg font-bold m-0 text-[#f1f1f4] tracking-tight">{place.name}</h3>

			<div className="flex items-center gap-0.5">
				{Array.from({ length: 5 }).map((_, i) => (
					<span
						key={`star-${place.id}-${i}`}
						className={`text-sm ${i < place.stars ? "text-[#facc15] opacity-100" : "text-[#6b6b85] opacity-30"}`}
					>
						★
					</span>
				))}
				<span className="text-xs text-[#6b6b85] ml-1.5 font-medium">{place.stars}/5</span>
			</div>

			<p className="text-[0.82rem] leading-relaxed text-[#a0a0b8] m-0">{place.description}</p>

			<div className="flex flex-col gap-1.5 p-3 rounded-xl bg-white/[0.02] border border-white/10">
				<div className="flex items-center gap-2 text-xs text-[#a0a0b8]">
					<MapPin size={14} className="shrink-0 opacity-60" />
					<span>{place.address}</span>
				</div>
				<div className="flex items-center gap-2 text-xs text-[#a0a0b8]">
					<Clock size={14} className="shrink-0 opacity-60" />
					<span>
						~{place.estimatedMinutesFromAirport} min from airport (
						{PROXIMITY_LABELS[place.proximityToAirport]})
					</span>
				</div>
				<div className="flex items-center gap-2 text-xs text-[#facc15]">
					<span className="font-semibold">Price:</span>
					<span>{place.priceRange}</span>
				</div>
			</div>

			<div className="pt-3 border-t border-white/10">
				<h4 className="text-xs font-semibold m-0 mb-2 text-[#a0a0b8]">💡 Tips</h4>
				<ul className="m-0 pl-[18px] flex flex-col gap-1 list-disc">
					{place.tips.map((tip) => (
						<li key={tip} className="text-xs text-[#6b6b85] leading-normal">{tip}</li>
					))}
				</ul>
			</div>
		</div>
	);
}
