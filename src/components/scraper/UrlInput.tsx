import { Globe, Loader2, Scan } from "lucide-react";

interface UrlInputProps {
	url: string;
	setUrl: (url: string) => void;
	onScrape: () => void;
	scraping: boolean;
}

export function UrlInput({ url, setUrl, onScrape, scraping }: UrlInputProps) {
	return (
		<div className="bg-[#111118] border border-white/5 rounded-[20px] p-2 mb-6 shadow-2xl">
			<div className="flex items-center gap-3 px-3 py-1">
				<Globe size={18} className="text-[#6b6b85]" />
				<input
					type="url"
					placeholder="Paste a travel blog URL (e.g. https://example.com/addis-ababa-guide)"
					value={url}
					onChange={(e) => setUrl(e.target.value)}
					className="flex-1 bg-transparent border-none text text-base py-3 outline-hidden w-full placeholder:text-[#6b6b85]"
					onKeyDown={(e) => e.key === "Enter" && onScrape()}
				/>
				<button
					type="button"
					className="flex items-center gap-2 px-5 py-2.5 rounded-xl border-none bg-[#d4a017] text-[#0a0a0f] text-sm font-bold cursor-pointer transition-all hover:bg-[#b8860b] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
					onClick={onScrape}
					disabled={scraping || !url.trim()}
				>
					{scraping ? (
						<>
							<Loader2 size={16} className="animate-spin" />
							<span>Scraping...</span>
						</>
					) : (
						<>
							<Scan size={16} />
							<span>Scrape</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
}
