import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { places as hardcodedPlaces } from "./places";
import type { Place } from "./types";

const STORAGE_PATH = join(process.cwd(), "src/data/scraped-places.json");

function readScrapedPlaces(): Place[] {
	try {
		const raw = readFileSync(STORAGE_PATH, "utf-8");
		return JSON.parse(raw) as Place[];
	} catch {
		return [];
	}
}

function writeScrapedPlaces(places: Place[]): void {
	writeFileSync(STORAGE_PATH, JSON.stringify(places, null, "\t"), "utf-8");
}

export function getScrapedPlacesIO(): Place[] {
	return readScrapedPlaces();
}

export function addScrapedPlaceIO(place: Place): { success: boolean; total: number } {
	const existing = readScrapedPlaces();
	// Prevent duplicates by id
	if (existing.some((p) => p.id === place.id)) {
		throw new Error(`Place with id "${place.id}" already exists`);
	}
	existing.push(place);
	writeScrapedPlaces(existing);
	return { success: true, total: existing.length };
}

export function deleteScrapedPlaceIO(id: string): { success: boolean; total: number } {
	const existing = readScrapedPlaces();
	const filtered = existing.filter((p) => p.id !== id);
	writeScrapedPlaces(filtered);
	return { success: true, total: filtered.length };
}

export function getAllPlacesIO(): Place[] {
	const scraped = readScrapedPlaces();
	return [...hardcodedPlaces, ...scraped];
}

export function getAllSourcesIO(): string[] {
	const scraped = readScrapedPlaces();
	const all = [...hardcodedPlaces, ...scraped];
	const sources = new Set<string>();
	for (const place of all) {
		for (const src of place.sourceBlogs) {
			sources.add(src);
		}
	}
	return Array.from(sources).sort();
}

export function getSourceMappingsIO(): { url: string; places: string[] }[] {
	const scraped = readScrapedPlaces();
	const all = [...hardcodedPlaces, ...scraped];
	const mapping: Record<string, string[]> = {};

	for (const place of all) {
		for (const src of place.sourceBlogs) {
			if (!mapping[src]) {
				mapping[src] = [];
			}
			if (!mapping[src].includes(place.name)) {
				mapping[src].push(place.name);
			}
		}
	}

	return Object.entries(mapping).map(([url, places]) => ({
		url,
		places: places.sort(),
	})).sort((a, b) => a.url.localeCompare(b.url));
}
