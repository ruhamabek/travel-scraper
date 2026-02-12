import {
	BUDGET_LABELS,
	CATEGORY_LABELS,
	PROXIMITY_LABELS,
	type Place,
} from "@/data/types";
import {
	Clock,
	Coffee,
	Landmark,
	MapPin,
	Moon,
	ShoppingBag,
	TreePine,
	Utensils,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
	food: <Utensils size={18} />,
	nightlife: <Moon size={18} />,
	parks: <TreePine size={18} />,
	cultural: <Landmark size={18} />,
	shopping: <ShoppingBag size={18} />,
	coffee: <Coffee size={18} />,
};

const BUDGET_STYLES: Record<string, string> = {
	luxury: "badge-luxury",
	moderate: "badge-moderate",
	local: "badge-local",
};

interface PlaceCardProps {
	place: Place;
}

export default function PlaceCard({ place }: PlaceCardProps) {
	return (
		<div className={`place-card place-card-${place.category}`}>
			<div className="card-header">
				<div className="card-category-icon">{CATEGORY_ICONS[place.category]}</div>
				<div className="card-badges">
					<span className={`badge ${BUDGET_STYLES[place.budgetTier]}`}>
						{BUDGET_LABELS[place.budgetTier]}
					</span>
					<span className="badge badge-category">
						{CATEGORY_LABELS[place.category]}
					</span>
				</div>
			</div>

			<h3 className="card-title">{place.name}</h3>

			<div className="card-stars">
				{Array.from({ length: 5 }).map((_, i) => (
					<span
						key={`star-${place.id}-${i}`}
						className={`card-star ${i < place.stars ? "filled" : ""}`}
					>
						★
					</span>
				))}
				<span className="card-stars-text">{place.stars}/5</span>
			</div>

			<p className="card-description">{place.description}</p>

			<div className="card-meta">
				<div className="card-meta-item">
					<MapPin size={14} />
					<span>{place.address}</span>
				</div>
				<div className="card-meta-item">
					<Clock size={14} />
					<span>
						~{place.estimatedMinutesFromAirport} min from airport (
						{PROXIMITY_LABELS[place.proximityToAirport]})
					</span>
				</div>
				<div className="card-meta-item card-price">
					<span className="price-label">Price:</span>
					<span>{place.priceRange}</span>
				</div>
			</div>

			<div className="card-tips">
				<h4 className="tips-title">💡 Tips</h4>
				<ul className="tips-list">
					{place.tips.map((tip) => (
						<li key={tip}>{tip}</li>
					))}
				</ul>
			</div>
		</div>
	);
}
