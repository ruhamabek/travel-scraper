export type Category =
	| "food"
	| "nightlife"
	| "parks"
	| "cultural"
	| "shopping"
	| "coffee";

export type BudgetTier = "luxury" | "moderate" | "local";

export type ProximityLevel = "close" | "moderate" | "far";

export interface Place {
	id: string;
	name: string;
	description: string;
	category: Category;
	budgetTier: BudgetTier;
	stars: 1 | 2 | 3 | 4 | 5;
	proximityToAirport: ProximityLevel;
	estimatedMinutesFromAirport: number;
	address: string;
	tips: string[];
	priceRange: string;
	sourceBlogs: string[];
}

export interface FilterState {
	categories: Category[];
	budgetTiers: BudgetTier[];
	minStars: number;
	proximityLevels: ProximityLevel[];
}

export const CATEGORY_LABELS: Record<Category, string> = {
	food: "Traditional Food",
	nightlife: "Nightlife",
	parks: "Parks & Nature",
	cultural: "Cultural Sites",
	shopping: "Shopping",
	coffee: "Coffee",
};

export const BUDGET_LABELS: Record<BudgetTier, string> = {
	luxury: "Luxury",
	moderate: "Moderate",
	local: "Local Budget",
};

export const PROXIMITY_LABELS: Record<ProximityLevel, string> = {
	close: "Close (< 20 min)",
	moderate: "Moderate (20–40 min)",
	far: "Far (40+ min)",
};
