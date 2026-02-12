import { FileText, MapPin } from "lucide-react";

export default function Header() {
	return (
		<header className="app-header">
			<div className="header-inner">
				<div className="header-brand">
					<div className="header-icon">
						<MapPin size={24} />
					</div>
					<div>
						<h1 className="header-title">Addis Ababa Travel Guide</h1>
						<p className="header-subtitle">
							Curated travel data for AI prompt injection
						</p>
					</div>
				</div>
				<div className="header-badge">
					<FileText size={16} />
					<span>Scraped from real travel blogs</span>
				</div>
			</div>
		</header>
	);
}
