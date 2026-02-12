import { createServerFn } from "@tanstack/react-start";
import { places } from "./places";
import {
	BUDGET_LABELS,
	CATEGORY_LABELS,
	PROXIMITY_LABELS,
	type BudgetTier,
	type Category,
	type FilterState,
	type Place,
	type ProximityLevel,
} from "./types";

function filterPlaces(filters: FilterState): Place[] {
	return places.filter((place) => {
		if (filters.categories.length > 0 && !filters.categories.includes(place.category)) {
			return false;
		}
		if (filters.budgetTiers.length > 0 && !filters.budgetTiers.includes(place.budgetTier)) {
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
}

function generateQABlock(place: Place): string {
	const stars = "⭐".repeat(place.stars);
	const budgetLabel = BUDGET_LABELS[place.budgetTier];
	const proximityLabel = PROXIMITY_LABELS[place.proximityToAirport];
	const categoryLabel = CATEGORY_LABELS[place.category];

	return `### ${place.name}

**Q: What is ${place.name} and why should I visit?**
A: ${place.description}

**Q: What category does it fall under?**
A: ${categoryLabel}

**Q: What is the budget level?**
A: ${budgetLabel} — Price range: ${place.priceRange}

**Q: How would you rate it?**
A: ${stars} (${place.stars}/5)

**Q: How far is it from Bole International Airport?**
A: ${proximityLabel} — approximately ${place.estimatedMinutesFromAirport} minutes from the airport.

**Q: Where exactly is it located?**
A: ${place.address}

**Q: Any tips for visitors?**
A:
${place.tips.map((tip) => `- ${tip}`).join("\n")}

---
`;
}

function buildMarkdown(filteredPlaces: Place[]): string {
	const groupedByCategory = filteredPlaces.reduce(
		(acc, place) => {
			if (!acc[place.category]) {
				acc[place.category] = [];
			}
			acc[place.category].push(place);
			return acc;
		},
		{} as Record<Category, Place[]>,
	);

	let md = `# Addis Ababa Travel Guide — Q&A Reference Data

> This document contains curated travel data for Addis Ababa, Ethiopia.
> It is structured in Q&A format for use as context in AI travel planning prompts.
> Data sourced from real travel blogs, reviews, and local recommendations.

---

## Quick Reference

| Budget Tier | Description |
|---|---|
| 🏆 Luxury | High-end restaurants, premium clubs, curated experiences ($10+/person) |
| 💰 Moderate | Mid-range spots, comfortable experiences ($3–15/person) |
| 🪙 Local Budget | Where locals go — authentic, affordable, unforgettable ($0.50–5/person) |

| Proximity | Distance from Bole International Airport |
|---|---|
| 📍 Close | Under 20 minutes |
| 🚕 Moderate | 20–40 minutes |
| 🗺️ Far | 40+ minutes |

---

`;

	const categoryOrder: Category[] = [
		"food",
		"coffee",
		"nightlife",
		"cultural",
		"parks",
		"shopping",
	];

	for (const category of categoryOrder) {
		const categoryPlaces = groupedByCategory[category];
		if (!categoryPlaces || categoryPlaces.length === 0) continue;

		const label = CATEGORY_LABELS[category];
		md += `## ${label}\n\n`;

		// Sort by stars descending, then by budget tier
		const budgetOrder: BudgetTier[] = ["luxury", "moderate", "local"];
		const sorted = [...categoryPlaces].sort((a, b) => {
			if (b.stars !== a.stars) return b.stars - a.stars;
			return budgetOrder.indexOf(a.budgetTier) - budgetOrder.indexOf(b.budgetTier);
		});

		for (const place of sorted) {
			md += generateQABlock(place);
			md += "\n";
		}
	}

	// Add a summary section
	md += `## Summary Statistics

- **Total places covered:** ${filteredPlaces.length}
- **Categories:** ${[...new Set(filteredPlaces.map((p) => CATEGORY_LABELS[p.category]))].join(", ")}
- **Budget breakdown:** ${filteredPlaces.filter((p) => p.budgetTier === "luxury").length} luxury, ${filteredPlaces.filter((p) => p.budgetTier === "moderate").length} moderate, ${filteredPlaces.filter((p) => p.budgetTier === "local").length} local
- **Proximity breakdown:** ${filteredPlaces.filter((p) => p.proximityToAirport === "close").length} close to airport, ${filteredPlaces.filter((p) => p.proximityToAirport === "moderate").length} moderate distance, ${filteredPlaces.filter((p) => p.proximityToAirport === "far").length} far from airport

---

*Data compiled from real travel blogs and local recommendations. Last updated: ${new Date().toISOString().split("T")[0]}*
`;

	return md;
}

export const generateMarkdownFn = createServerFn({
	method: "GET",
}).handler(async () => {
	const allPlaces = filterPlaces({
		categories: [],
		budgetTiers: [],
		minStars: 1,
		proximityLevels: [],
	});
	return buildMarkdown(allPlaces);
});

export const generateFilteredMarkdownFn = createServerFn({
	method: "POST",
}).handler(async (ctx) => {
	const filters = ctx as unknown as FilterState;
	const filteredPlaces = filterPlaces(filters);
	return buildMarkdown(filteredPlaces);
});

export { filterPlaces, buildMarkdown };
