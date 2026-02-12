import { createFileRoute } from "@tanstack/react-router";
import {
	AlertCircle,
	CheckCircle,
	Scan,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import {
	addScrapedPlace,
	deleteScrapedPlace,
	getScrapedPlaces,
} from "@/data/place-storage";
import { extractPlaceFromContent } from "@/data/extract-place";
import { scrapeUrl, type ScrapedContent } from "@/data/scrape-url";
import type {
	BudgetTier,
	Category,
	Place,
	ProximityLevel,
} from "@/data/types";

import { UrlInput } from "@/components/scraper/UrlInput";
import { ScrapedContentCard } from "@/components/scraper/ScrapedContentCard";
import { PlaceForm } from "@/components/scraper/PlaceForm";
import { ScrapedPlacesList } from "@/components/scraper/ScrapedPlacesList";

export const Route = createFileRoute("/scrape")({ component: ScrapePage });

function ScrapePage() {
	const [url, setUrl] = useState("");
	const [scraping, setScraping] = useState(false);
	const [scrapedContent, setScrapedContent] = useState<ScrapedContent | null>(
		null,
	);
	const [scrapeError, setScrapeError] = useState<string | null>(null);
	const [scrapedPlaces, setScrapedPlaces] = useState<Place[]>([]);
	const [showForm, setShowForm] = useState(false);
	const [saving, setSaving] = useState(false);
	const [extracting, setExtracting] = useState(false);
	const [saveMessage, setSaveMessage] = useState<{
		type: "success" | "error";
		text: string;
	} | null>(null);

	// Form state
	const [formData, setFormData] = useState<{
		name: string;
		description: string;
		category: Category;
		budgetTier: BudgetTier;
		stars: 1 | 2 | 3 | 4 | 5;
		proximityToAirport: ProximityLevel;
		estimatedMinutesFromAirport: number;
		address: string;
		tips: string;
		priceRange: string;
	}>({
		name: "",
		description: "",
		category: "food",
		budgetTier: "moderate",
		stars: 3,
		proximityToAirport: "moderate",
		estimatedMinutesFromAirport: 25,
		address: "",
		tips: "",
		priceRange: "",
	});

	const loadScrapedPlaces = useCallback(async () => {
		try {
			const places = await getScrapedPlaces();
			setScrapedPlaces(places);
		} catch {
			setScrapedPlaces([]);
		}
	}, []);

	useEffect(() => {
		loadScrapedPlaces();
	}, [loadScrapedPlaces]);

	const handleScrape = async () => {
		if (!url.trim()) return;
		setScraping(true);
		setScrapeError(null);
		setScrapedContent(null);

		try {
			const content = await (scrapeUrl as any)({ data: { url: url.trim() } });
			setScrapedContent(content);
		} catch (err) {
			setScrapeError(
				err instanceof Error ? err.message : "Failed to scrape URL",
			);
		} finally {
			setScraping(false);
		}
	};

	const handleAddPlace = async () => {
		if (!formData.name.trim()) return;
		setSaving(true);
		setSaveMessage(null);

		const place: Place = {
			id: formData.name
				.toLowerCase()
				.replace(/[^a-z0-9]+/g, "-")
				.replace(/(^-|-$)/g, ""),
			name: formData.name.trim(),
			description: formData.description.trim(),
			category: formData.category,
			budgetTier: formData.budgetTier,
			stars: formData.stars,
			proximityToAirport: formData.proximityToAirport,
			estimatedMinutesFromAirport: formData.estimatedMinutesFromAirport,
			address: formData.address.trim(),
			tips: formData.tips
				.split("\n")
				.map((t) => t.trim())
				.filter(Boolean),
			priceRange: formData.priceRange.trim(),
			sourceBlogs: scrapedContent ? [scrapedContent.url] : ["manual entry"],
		};

		try {
			await (addScrapedPlace as any)({ data: place });
			setSaveMessage({
				type: "success",
				text: `"${place.name}" added successfully!`,
			});
			setFormData({
				name: "",
				description: "",
				category: "food",
				budgetTier: "moderate",
				stars: 3,
				proximityToAirport: "moderate",
				estimatedMinutesFromAirport: 25,
				address: "",
				tips: "",
				priceRange: "",
			});
			setShowForm(false);
			await loadScrapedPlaces();
		} catch (err) {
			setSaveMessage({
				type: "error",
				text: err instanceof Error ? err.message : "Failed to save place",
			});
		} finally {
			setSaving(false);
			setTimeout(() => setSaveMessage(null), 4000);
		}
	};

	const handleDelete = async (id: string) => {
		try {
			await (deleteScrapedPlace as any)({ data: { id } });
			await loadScrapedPlaces();
		} catch {
			throw new Error("Failed to delete place");
		}
	};
    
	const handleAutoFill = async () => {
		if (!scrapedContent) return;
		setExtracting(true);
		setSaveMessage(null);

		try {
			// Ensure form is visible
			setShowForm(true);
			
			const result = await (extractPlaceFromContent as any)({ 
				data: { content: scrapedContent.fullText } 
			});
			
			if (result) {
				setFormData(prev => ({
					...prev,
					...result,
 					tips: Array.isArray(result.tips) ? result.tips.join('\n') : result.tips || prev.tips,
				}));
				setSaveMessage({
					type: "success",
					text: "Form populated with extracted data!",
				});
			}
		} catch (err) {
			setSaveMessage({
				type: "error",
				text: err instanceof Error ? err.message : "Failed to extract information",
			});
		} finally {
			setExtracting(false);
			setTimeout(() => setSaveMessage(null), 4000);
		}
	};

	const downloadRawMarkdown = () => {
		if (!scrapedContent) return;
		const md = `# ${scrapedContent.title}\n\n**Source URL:** ${scrapedContent.url}\n**Scraped at:** ${scrapedContent.scrapedAt}\n\n---\n\n${scrapedContent.fullText}`;
		const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${scrapedContent.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-raw.md`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	};

	return (
		<main className="py-10 px-6 max-w-[1200px] mx-auto">
			<div className="flex flex-col gap-6">
				{/* Page Header */}
				<div className="text-center mb-12">
					<div className="w-14 h-14 rounded-2xl bg-[#facc15]/10 flex items-center justify-center text-[#facc15] mx-auto mb-4">
						<Scan size={28} />
					</div>
					<h1 className="text-[2rem] font-extrabold m-0 mb-3 tracking-[-0.03em] text-white">
						Blog Scraper
					</h1>
					<p className="text-base text-[#6b6b85] max-w-[600px] mx-auto">
						Scrape travel blogs with Playwright and curate new places for the
						guide. Content is extracted live and places are saved to the
						database.
					</p>
				</div>

				<UrlInput
					url={url}
					setUrl={setUrl}
					onScrape={handleScrape}
					scraping={scraping}
				/>

				{/* Errors & Status */}
				{scrapeError && (
					<div className="flex items-center gap-2.5 px-4 py-3 rounded-xl mb-6 text-sm bg-red-400/10 border border-red-400/20 text-red-400">
						<AlertCircle size={16} />
						<span>{scrapeError}</span>
					</div>
				)}

				{saveMessage && (
					<div
						className={`flex items-center gap-2.5 px-4 py-3 rounded-xl mb-6 text-sm border 
							${
								saveMessage.type === "success"
									? "bg-green-400/10 border-green-400/20 text-green-400"
									: "bg-red-400/10 border-red-400/20 text-red-400"
							}`}
					>
						{saveMessage.type === "success" ? (
							<CheckCircle size={16} />
						) : (
							<AlertCircle size={16} />
						)}
						<span>{saveMessage.text}</span>
					</div>
				)}

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
					{scrapedContent && (
						<ScrapedContentCard
							content={scrapedContent}
							onAutoFill={handleAutoFill}
							onToggleForm={() => setShowForm((prev) => !prev)}
							onDownload={downloadRawMarkdown}
							showForm={showForm}
							extracting={extracting}
						/>
					)}

					{showForm && (
						<PlaceForm
							formData={formData}
							setFormData={setFormData}
							onSave={handleAddPlace}
							saving={saving}
						/>
					)}
				</div>

				<ScrapedPlacesList places={scrapedPlaces} onDelete={handleDelete} />
			</div>
		</main>
	);
}
