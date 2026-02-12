import {
	BUDGET_LABELS,
	CATEGORY_LABELS,
	PROXIMITY_LABELS,
	type BudgetTier,
	type Category,
	type FilterState,
	type ProximityLevel,
} from "@/data/types";
import {
	Coffee,
	Landmark,
	Moon,
	ShoppingBag,
	TreePine,
	Utensils,
} from "lucide-react";

const CATEGORY_ICONS: Record<Category, React.ReactNode> = {
	food: <Utensils size={16} />,
	nightlife: <Moon size={16} />,
	parks: <TreePine size={16} />,
	cultural: <Landmark size={16} />,
	shopping: <ShoppingBag size={16} />,
	coffee: <Coffee size={16} />,
};

interface FilterBarProps {
	filters: FilterState;
	onFiltersChange: (filters: FilterState) => void;
	totalResults: number;
}

export default function FilterBar({
	filters,
	onFiltersChange,
	totalResults,
}: FilterBarProps) {
	const toggleCategory = (category: Category) => {
		const next = filters.categories.includes(category)
			? filters.categories.filter((c) => c !== category)
			: [...filters.categories, category];
		onFiltersChange({ ...filters, categories: next });
	};

	const toggleBudget = (tier: BudgetTier) => {
		const next = filters.budgetTiers.includes(tier)
			? filters.budgetTiers.filter((b) => b !== tier)
			: [...filters.budgetTiers, tier];
		onFiltersChange({ ...filters, budgetTiers: next });
	};

	const toggleProximity = (level: ProximityLevel) => {
		const next = filters.proximityLevels.includes(level)
			? filters.proximityLevels.filter((p) => p !== level)
			: [...filters.proximityLevels, level];
		onFiltersChange({ ...filters, proximityLevels: next });
	};

	const setMinStars = (stars: number) => {
		onFiltersChange({ ...filters, minStars: stars });
	};

	const clearAll = () => {
		onFiltersChange({
			categories: [],
			budgetTiers: [],
			minStars: 1,
			proximityLevels: [],
		});
	};

	const hasActiveFilters =
		filters.categories.length > 0 ||
		filters.budgetTiers.length > 0 ||
		filters.minStars > 1 ||
		filters.proximityLevels.length > 0;

	return (
		<div className="bg-[#16161f]/80 backdrop-blur-lg border border-white/10 rounded-2xl p-5 flex flex-col gap-5">
			<div className="flex items-center justify-between">
				<h2 className="text-base font-bold m-0 text-[#f1f1f4]">Filters</h2>
				<div className="flex items-center gap-2.5">
					<span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#facc15]/10 border border-[#facc15]/15 text-[#facc15]">
						{totalResults} places
					</span>
					{hasActiveFilters && (
						<button 
							type="button" 
							className="text-[0.7rem] text-[#6b6b85] bg-transparent border-none cursor-pointer px-2 py-0.5 rounded-md transition-all hover:text-red-400 hover:bg-red-500/10"
							onClick={clearAll}
						>
							Clear all
						</button>
					)}
				</div>
			</div>

			{/* Category Filter */}
			<div className="flex flex-col gap-2">
				<h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#6b6b85] m-0">Category</h3>
				<div className="flex flex-wrap gap-1.5">
					{(Object.keys(CATEGORY_LABELS) as Category[]).map((cat) => (
						<button
							type="button"
							key={cat}
							className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium cursor-pointer transition-all whitespace-nowrap
								${filters.categories.includes(cat) 
									? "bg-[#facc15]/10 border-[#facc15]/30 text-[#fde047]" 
									: "bg-white/5 border-white/10 text-[#a0a0b8] hover:bg-white/10 hover:border-white/15 hover:text-[#f1f1f4]"
								}`}
							onClick={() => toggleCategory(cat)}
						>
							{CATEGORY_ICONS[cat]}
							<span>{CATEGORY_LABELS[cat]}</span>
						</button>
					))}
				</div>
			</div>

			{/* Budget Filter */}
			<div className="flex flex-col gap-2">
				<h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#6b6b85] m-0">Budget</h3>
				<div className="flex flex-wrap gap-1.5">
					{(["luxury", "moderate", "local"] as BudgetTier[]).map((tier) => {
						const icons = { luxury: "🏆", moderate: "💰", local: "🪙" };
						return (
							<button
								type="button"
								key={tier}
								className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium cursor-pointer transition-all whitespace-nowrap
									${filters.budgetTiers.includes(tier) 
										? "bg-[#facc15]/10 border-[#facc15]/30 text-[#fde047]" 
										: "bg-white/5 border-white/10 text-[#a0a0b8] hover:bg-white/10 hover:border-white/15 hover:text-[#f1f1f4]"
									}`}
								onClick={() => toggleBudget(tier)}
							>
								<span>{icons[tier]}</span>
								<span>{BUDGET_LABELS[tier]}</span>
							</button>
						);
					})}
				</div>
			</div>

			{/* Star Rating Filter */}
			<div className="flex flex-col gap-2">
				<h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#6b6b85] m-0">Minimum Rating</h3>
				<div className="flex items-center gap-1">
					{[1, 2, 3, 4, 5].map((star) => (
						<button
							type="button"
							key={star}
							className={`w-8 h-8 rounded-lg border flex items-center justify-center text-base cursor-pointer transition-all
								${filters.minStars >= star 
									? "bg-[#facc15]/15 border-[#facc15]/30 text-[#facc15]" 
									: "bg-white/5 border-white/10 text-[#6b6b85] hover:bg-[#facc15]/10 hover:border-[#facc15]/20"
								}
							`}
							onClick={() => setMinStars(star === filters.minStars ? 1 : star)}
							title={`${star} star${star > 1 ? "s" : ""} and above`}
						>
							★
						</button>
					))}
					<span className="text-[0.7rem] text-[#6b6b85] ml-2">
						{filters.minStars > 1 ? `${filters.minStars}+ stars` : "All ratings"}
					</span>
				</div>
			</div>

			{/* Proximity Filter */}
			<div className="flex flex-col gap-2">
				<h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#6b6b85] m-0">Airport Proximity</h3>
				<div className="flex flex-wrap gap-1.5">
					{(["close", "moderate", "far"] as ProximityLevel[]).map((level) => {
						const icons = { close: "📍", moderate: "🚕", far: "🗺️" };
						return (
							<button
								type="button"
								key={level}
								className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium cursor-pointer transition-all whitespace-nowrap
									${filters.proximityLevels.includes(level) 
										? "bg-[#facc15]/10 border-[#facc15]/30 text-[#fde047]" 
										: "bg-white/5 border-white/10 text-[#a0a0b8] hover:bg-white/10 hover:border-white/15 hover:text-[#f1f1f4]"
									}`}
								onClick={() => toggleProximity(level)}
							>
								<span>{icons[level]}</span>
								<span>{PROXIMITY_LABELS[level]}</span>
							</button>
						);
					})}
				</div>
			</div>
		</div>
	);
}
