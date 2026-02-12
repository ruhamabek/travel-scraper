import { Check, Copy, Download, X } from "lucide-react";
import { useCallback, useState } from "react";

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
		<div className="modal-overlay" onClick={onClose}>
			<div
				className="modal-content"
				onClick={(e) => e.stopPropagation()}
			>
				<div className="modal-header">
					<h2 className="modal-title">Generated Markdown</h2>
					<div className="modal-actions">
						<button
							type="button"
							className="modal-action-btn"
							onClick={handleCopy}
							title="Copy to clipboard"
						>
							{copied ? <Check size={18} /> : <Copy size={18} />}
							<span>{copied ? "Copied!" : "Copy"}</span>
						</button>
						<button
							type="button"
							className="modal-action-btn modal-action-primary"
							onClick={handleDownload}
							title="Download .md file"
						>
							<Download size={18} />
							<span>Download .md</span>
						</button>
						<button
							type="button"
							className="modal-close-btn"
							onClick={onClose}
							title="Close"
						>
							<X size={18} />
						</button>
					</div>
				</div>
				<div className="modal-body">
					<pre className="markdown-preview">
						<code>{markdown}</code>
					</pre>
				</div>
			</div>
		</div>
	);
}
