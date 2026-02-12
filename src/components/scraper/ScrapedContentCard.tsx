import { Download, Loader2, Plus, Sparkles } from "lucide-react";
import type { ScrapedContent } from "@/data/scrape-url";

interface ScrapedContentCardProps {
	content: ScrapedContent;
	onAutoFill: () => void;
	onToggleForm: () => void;
	onDownload: () => void;
	showForm: boolean;
	extracting: boolean;
}

export function ScrapedContentCard({
	content,
	onAutoFill,
	onToggleForm,
	onDownload,
	showForm,
	extracting,
}: ScrapedContentCardProps) {
	return (
		<div className="bg-[#16161f] border border-white/5 rounded-[20px] flex flex-col h-fit">
			<div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
				<h2 className="text-[1.1rem] font-bold m-0 text-white">Scraped Content</h2>
				<span className="text-xs text-[#6b6b85] max-w-[200px] truncate">
					{content.title}
				</span>
			</div>

			<div className="flex gap-2 px-6 py-4 flex-wrap">
				<div className="text-[0.7rem] px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-[#a0a0b8]">
					{content.headings.length} headings
				</div>
				<div className="text-[0.7rem] px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-[#a0a0b8]">
					{content.paragraphs.length} paragraphs
				</div>
				<div className="text-[0.7rem] px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-[#a0a0b8]">
					{content.listItems.length} list items
				</div>
			</div>

			<div className="px-6 pb-5 flex-1 max-h-[500px] overflow-y-auto">
				<pre className="m-0 font-sans text-sm leading-relaxed text-[#a0a0b8] whitespace-pre-wrap">
					{content.fullText}
				</pre>
			</div>

			<div className="px-6 py-5 border-t border-white/5 flex flex-wrap gap-3">
				<button
					type="button"
					className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl border border-white/10 bg-white/5 text-[#f1f1f4] text-sm font-semibold cursor-pointer transition-all hover:bg-white/10 hover:border-[#facc15]"
					onClick={onDownload}
				>
					<Download size={16} />
					<span>Download raw as Markdown</span>
				</button>
				<button
					type="button"
					className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl border-none bg-linear-to-br from-[#d4a017] to-[#facc15] text-[#0a0a0f] text-sm font-bold cursor-pointer transition-all hover:scale-[1.02] hover:shadow-lg active:scale-95 disabled:opacity-50"
					onClick={onAutoFill}
					disabled={extracting}
				>
					{extracting ? (
						<Loader2 size={16} className="animate-spin" />
					) : (
						<Sparkles size={16} />
					)}
					<span>Magic Auto-fill</span>
				</button>
				<button
					type="button"
					className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl border border-white/10 bg-white/5 text-[#f1f1f4] text-sm font-semibold cursor-pointer transition-all hover:bg-white/10"
					onClick={onToggleForm}
				>
					<Plus size={16} />
					<span>{showForm ? "Hide Form" : "Add Manually"}</span>
				</button>
			</div>
		</div>
	);
}
