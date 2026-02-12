import {
	BUDGET_LABELS,
	CATEGORY_LABELS,
	PROXIMITY_LABELS,
} from "@/data/types";
import type { BudgetTier, Category, ProximityLevel } from "@/data/types";
import { Loader2, Plus } from "lucide-react";

interface PlaceFormData {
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
}

interface PlaceFormProps {
	formData: PlaceFormData;
	setFormData: React.Dispatch<React.SetStateAction<PlaceFormData>>;
	onSave: () => void;
	saving: boolean;
}

export function PlaceForm({
	formData,
	setFormData,
	onSave,
	saving,
}: PlaceFormProps) {
	return (
		<div className="bg-[#16161f] border border-white/5 rounded-[20px] flex flex-col h-fit">
			<div className="px-6 py-5 border-b border-white/5">
				<h2 className="text-[1.1rem] font-bold m-0 text-white">Add New Place</h2>
			</div>

			<div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
				<div className="flex flex-col gap-2 col-span-2">
					<label className="text-xs font-semibold text-[#6b6b85] uppercase tracking-[0.05em]">
						Name
					</label>
					<input
						type="text"
						className="bg-[#1e1e2a] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#f1f1f4] outline-hidden focus:border-[#d4a017]"
						placeholder="e.g. Yod Abyssinia"
						value={formData.name}
						onChange={(e) =>
							setFormData((d) => ({
								...d,
								name: e.target.value,
							}))
						}
					/>
				</div>

				<div className="flex flex-col gap-2 col-span-2">
					<label className="text-xs font-semibold text-[#6b6b85] uppercase tracking-[0.05em]">
						Description (Supports Markdown)
					</label>
					<textarea
						className="bg-[#1e1e2a] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#f1f1f4] outline-hidden focus:border-[#d4a017] w-full"
						rows={3}
						placeholder="Describe the place..."
						value={formData.description}
						onChange={(e) =>
							setFormData((d) => ({
								...d,
								description: e.target.value,
							}))
						}
					/>
				</div>

				<div className="flex flex-col gap-2">
					<label className="text-xs font-semibold text-[#6b6b85] uppercase tracking-[0.05em]">
						Category
					</label>
					<select
						className="bg-[#1e1e2a] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#f1f1f4] outline-hidden focus:border-[#d4a017] w-full"
						value={formData.category}
						onChange={(e) =>
							setFormData((d) => ({
								...d,
								category: e.target.value as Category,
							}))
						}
					>
						{(
							Object.entries(CATEGORY_LABELS) as [Category, string][]
						).map(([val, label]) => (
							<option key={val} value={val}>
								{label}
							</option>
						))}
					</select>
				</div>

				<div className="flex flex-col gap-2">
					<label className="text-xs font-semibold text-[#6b6b85] uppercase tracking-[0.05em]">
						Budget Tier
					</label>
					<select
						className="bg-[#1e1e2a] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#f1f1f4] outline-hidden focus:border-[#d4a017] w-full"
						value={formData.budgetTier}
						onChange={(e) =>
							setFormData((d) => ({
								...d,
								budgetTier: e.target.value as BudgetTier,
							}))
						}
					>
						{(
							Object.entries(BUDGET_LABELS) as [BudgetTier, string][]
						).map(([val, label]) => (
							<option key={val} value={val}>
								{label}
							</option>
						))}
					</select>
				</div>

				<div className="flex flex-col gap-2">
					<label className="text-xs font-semibold text-[#6b6b85] uppercase tracking-[0.05em]">
						Star Rating
					</label>
					<div className="flex gap-1">
						{([1, 2, 3, 4, 5] as const).map((s) => (
							<button
								type="button"
								key={s}
								className={`bg-transparent border-none text-xl p-0 cursor-pointer transition-colors ${formData.stars >= s ? "text-[#facc15]" : "text-[#6b6b85]"}`}
								onClick={() =>
									setFormData((d) => ({
										...d,
										stars: s,
									}))
								}
							>
								★
							</button>
						))}
					</div>
				</div>

				<div className="flex flex-col gap-2">
					<label className="text-xs font-semibold text-[#6b6b85] uppercase tracking-[0.05em]">
						Airport Proximity
					</label>
					<select
						className="bg-[#1e1e2a] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#f1f1f4] outline-hidden focus:border-[#d4a017] w-full"
						value={formData.proximityToAirport}
						onChange={(e) =>
							setFormData((d) => ({
								...d,
								proximityToAirport: e.target.value as ProximityLevel,
							}))
						}
					>
						{(
							Object.entries(PROXIMITY_LABELS) as [ProximityLevel, string][]
						).map(([val, label]) => (
							<option key={val} value={val}>
								{label}
							</option>
						))}
					</select>
				</div>

				<div className="flex flex-col gap-2">
					<label className="text-xs font-semibold text-[#6b6b85] uppercase tracking-[0.05em]">
						Minutes from Airport
					</label>
					<input
						type="number"
						className="bg-[#1e1e2a] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#f1f1f4] outline-hidden focus:border-[#d4a017] w-full"
						min={1}
						max={120}
						value={formData.estimatedMinutesFromAirport}
						onChange={(e) =>
							setFormData((d) => ({
								...d,
								estimatedMinutesFromAirport: Number.parseInt(e.target.value),
							}))
						}
					/>
				</div>

				<div className="flex flex-col gap-2">
					<label className="text-xs font-semibold text-[#6b6b85] uppercase tracking-[0.05em]">
						Price Range
					</label>
					<input
						type="text"
						className="bg-[#1e1e2a] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#f1f1f4] outline-hidden focus:border-[#d4a017] w-full"
						placeholder="e.g. $5–15 per person"
						value={formData.priceRange}
						onChange={(e) =>
							setFormData((d) => ({
								...d,
								priceRange: e.target.value,
							}))
						}
					/>
				</div>

				<div className="flex flex-col gap-2 col-span-2">
					<label className="text-xs font-semibold text-[#6b6b85] uppercase tracking-[0.05em]">
						Address
					</label>
					<input
						type="text"
						className="bg-[#1e1e2a] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#f1f1f4] outline-hidden focus:border-[#d4a017] w-full"
						placeholder="e.g. Bole Road, Addis Ababa"
						value={formData.address}
						onChange={(e) =>
							setFormData((d) => ({
								...d,
								address: e.target.value,
							}))
						}
					/>
				</div>

				<div className="flex flex-col gap-2 col-span-2">
					<label className="text-xs font-semibold text-[#6b6b85] uppercase tracking-[0.05em]">
						Tips (one per line, supports markdown)
					</label>
					<textarea
						className="bg-[#1e1e2a] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#f1f1f4] outline-hidden focus:border-[#d4a017] w-full"
						rows={3}
						placeholder={
							"Arrive early for the best seats\nTry the macchiato\nCash preferred"
						}
						value={formData.tips}
						onChange={(e) =>
							setFormData((d) => ({
								...d,
								tips: e.target.value,
							}))
						}
					/>
				</div>

				<div className="col-span-2 mt-2">
					<button
						type="button"
						className="flex items-center justify-center gap-2.5 w-full bg-[#16a34a] text-white border-none py-3.5 rounded-xl font-bold cursor-pointer transition-all hover:bg-[#15803d] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
						onClick={onSave}
						disabled={saving || !formData.name.trim()}
					>
						{saving ? (
							<>
								<Loader2 size={16} className="animate-spin" />
								<span>Saving...</span>
							</>
						) : (
							<>
								<Plus size={16} />
								<span>Add Place to Guide</span>
							</>
						)}
					</button>
				</div>
			</div>
		</div>
	);
}
