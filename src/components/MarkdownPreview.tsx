import { Check, Copy, Download, X } from "lucide-react";
import { useCallback, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownPreviewProps {
	markdown: string;
	isOpen: boolean;
	onClose: () => void;
}

export default function MarkdownPreview({
	markdown,
	isOpen,
	onClose,
}: MarkdownPreviewProps) {
	const [copied, setCopied] = useState(false);

	const handleCopy = useCallback(async () => {
		await navigator.clipboard.writeText(markdown);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	}, [markdown]);

	const handleDownload = useCallback(() => {
		const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "addis-ababa-travel-guide.md";
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	}, [markdown]);

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-100 bg-black/70 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-200" onClick={onClose}>
			<div
				className="w-full max-w-[900px] max-h-[85vh] bg-[#16161f] border border-white/10 rounded-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300 shadow-2xl"
				onClick={(e) => e.stopPropagation()}
			>
				<div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
					<h2 className="text-lg font-bold m-0 text-white">Generated Markdown</h2>
					<div className="flex items-center gap-2">
						<button
							type="button"
							className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/10 bg-white/5 text-[#a0a0b8] text-sm font-medium cursor-pointer transition-all hover:bg-white/10 hover:text-white"
							onClick={handleCopy}
							title="Copy to clipboard"
						>
							{copied ? <Check size={18} /> : <Copy size={18} />}
							<span>{copied ? "Copied!" : "Copy"}</span>
						</button>
						<button
							type="button"
							className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-transparent bg-linear-to-br from-[#d4a017] to-[#d4a017] text-[#0a0a0f] text-sm font-medium cursor-pointer transition-all hover:shadow-[0_4px_12px_rgba(212,160,23,0.3)] hover:-translate-y-0.5"
							onClick={handleDownload}
							title="Download .md file"
						>
							<Download size={18} />
							<span>Download .md</span>
						</button>
						<button
							type="button"
							className="w-9 h-9 rounded-xl border border-white/10 bg-white/5 text-[#6b6b85] cursor-pointer flex items-center justify-center transition-all hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400"
							onClick={onClose}
							title="Close"
						>
							<X size={18} />
						</button>
					</div>
				</div>
				<div className="flex-1 overflow-y-auto p-6">
					<div className="m-0 p-5 rounded-xl bg-[#0a0a0f] border border-white/5 font-mono text-xs leading-relaxed text-[#a0a0b8] whitespace-pre-wrap wrap-break-word overflow-x-auto">
						<ReactMarkdown remarkPlugins={[remarkGfm]}>
							{markdown}
						</ReactMarkdown>
					</div>
				</div>
			</div>
		</div>
	);
}
