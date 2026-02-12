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
		<div className="filter-bar">
			<div className="filter-bar-header">
				<h2 className="filter-title">Filters</h2>
				<div className="filter-meta">
					<span className="result-count">{totalResults} places</span>
					{hasActiveFilters && (
						<button type="button" className="clear-filters-btn" onClick={clearAll}>
							Clear all
						</button>
					)}
				</div>
			</div>

			{/* Category Filter */}
			<div className="filter-section">
				<h3 className="filter-section-title">Category</h3>
				<div className="filter-pills">
					{(Object.keys(CATEGORY_LABELS) as Category[]).map((cat) => (
						<button
							type="button"
							key={cat}
							className={`filter-pill ${filters.categories.includes(cat) ? "active" : ""}`}
							onClick={() => toggleCategory(cat)}
						>
							{CATEGORY_ICONS[cat]}
							<span>{CATEGORY_LABELS[cat]}</span>
						</button>
					))}
				</div>
			</div>

			{/* Budget Filter */}
			<div className="filter-section">
				<h3 className="filter-section-title">Budget</h3>
				<div className="filter-pills">
					{(["luxury", "moderate", "local"] as BudgetTier[]).map((tier) => {
						const icons = { luxury: "🏆", moderate: "💰", local: "🪙" };
						return (
							<button
								type="button"
								key={tier}
								className={`filter-pill ${filters.budgetTiers.includes(tier) ? "active" : ""}`}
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
			<div className="filter-section">
				<h3 className="filter-section-title">Minimum Rating</h3>
				<div className="star-filter">
					{[1, 2, 3, 4, 5].map((star) => (
						<button
							type="button"
							key={star}
							className={`star-btn ${filters.minStars >= star ? "active" : ""}`}
							onClick={() => setMinStars(star === filters.minStars ? 1 : star)}
							title={`${star} star${star > 1 ? "s" : ""} and above`}
						>
							★
						</button>
					))}
					<span className="star-label">
						{filters.minStars > 1 ? `${filters.minStars}+ stars` : "All ratings"}
					</span>
				</div>
			</div>

			{/* Proximity Filter */}
			<div className="filter-section">
				<h3 className="filter-section-title">Airport Proximity</h3>
				<div className="filter-pills">
					{(["close", "moderate", "far"] as ProximityLevel[]).map((level) => {
						const icons = { close: "📍", moderate: "🚕", far: "🗺️" };
						return (
							<button
								type="button"
								key={level}
								className={`filter-pill ${filters.proximityLevels.includes(level) ? "active" : ""}`}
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
