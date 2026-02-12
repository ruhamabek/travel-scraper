import type { Place } from "./types";

export const places: Place[] = [
	// ═══════════════════════════════════════════
	// FOOD — Traditional & Fine Dining
	// ═══════════════════════════════════════════
	{
		id: "yod-abyssinia",
		name: "Yod Abyssinia",
		description:
			"Iconic cultural restaurant with live traditional music, Eskista dancing, and a full Ethiopian dining experience. Famous among tourists and locals alike for its injera platters and tej (honey wine). A must-visit dinner spot that captures the essence of Ethiopian hospitality.",
		category: "food",
		budgetTier: "luxury",
		stars: 5,
		proximityToAirport: "moderate",
		estimatedMinutesFromAirport: 25,
		address: "Bole Road, Addis Ababa",
		tips: [
			"Book ahead for evening shows — they fill up fast",
			"Try the beyaynetu (fasting platter) for the full variety",
			"The cultural dance show starts around 8 PM",
		],
		priceRange: "$15–30 per person",
		sourceBlogs: ["museumofwander.com", "lonelyplanet.com"],
	},
	{
		id: "castelli-restaurant",
		name: "Castelli Restaurant",
		description:
			"One of the oldest Italian restaurants in Africa, dating back to the 1940s. Known for its old-world charm, white tablecloths, and classic Italian-Ethiopian fusion dishes. A fine dining institution in Piazza.",
		category: "food",
		budgetTier: "luxury",
		stars: 5,
		proximityToAirport: "far",
		estimatedMinutesFromAirport: 40,
		address: "Piazza, Addis Ababa",
		tips: [
			"Reservations are essential for dinner",
			"Try the homemade pasta — it's been the same recipe for decades",
			"Cash preferred, but cards accepted",
		],
		priceRange: "$20–40 per person",
		sourceBlogs: ["tripadvisor.com", "lonelyplanet.com"],
	},
	{
		id: "four-sisters-restaurant",
		name: "Four Sisters Restaurant",
		description:
			"Upscale Ethiopian restaurant run by four sisters, specializing in traditional dishes with a refined presentation. Beautiful garden setting with excellent service. Popular with expats and visitors seeking authentic Ethiopian cuisine in an elegant environment.",
		category: "food",
		budgetTier: "luxury",
		stars: 4,
		proximityToAirport: "moderate",
		estimatedMinutesFromAirport: 30,
		address: "Bole, Addis Ababa",
		tips: [
			"The tibs and kitfo are standout dishes",
			"Great for groups — order the family-style platter",
			"The garden terrace is lovely for lunch",
		],
		priceRange: "$12–25 per person",
		sourceBlogs: ["tripadvisor.com"],
	},
	{
		id: "kategna-restaurant",
		name: "Kategna Restaurant",
		description:
			"Popular mid-range Ethiopian restaurant known for generous portions of traditional dishes. A favorite among both locals and tourists for its authentic flavors without the tourist premium. Multiple locations across the city.",
		category: "food",
		budgetTier: "moderate",
		stars: 4,
		proximityToAirport: "moderate",
		estimatedMinutesFromAirport: 20,
		address: "Multiple locations, Bole area",
		tips: [
			"The special tibs is their signature dish",
			"Lunch is less crowded than dinner",
			"Great coffee ceremony experience after your meal",
		],
		priceRange: "$5–12 per person",
		sourceBlogs: ["beyondbabeesh.com", "tripadvisor.com"],
	},
	{
		id: "bole-butcher-shops",
		name: "Local Butcher Shops (Bole Area)",
		description:
			"Authentic neighborhood butcher shops where locals gather for fresh fried meat with onions, peppers, and injera. The experience is raw, real, and unforgettable. You pick your cut, they cook it on the spot.",
		category: "food",
		budgetTier: "local",
		stars: 4,
		proximityToAirport: "close",
		estimatedMinutesFromAirport: 15,
		address: "Various locations, Bole district",
		tips: [
			"Point to what you want — language barrier is part of the charm",
			"Best visited for lunch when the meat is freshest",
			"Pair with a local beer (St. George or Meta)",
		],
		priceRange: "$2–5 per person",
		sourceBlogs: ["beyondbabeesh.com"],
	},
	{
		id: "shiro-meda-eateries",
		name: "Shiro Meda Local Eateries",
		description:
			"Tiny hole-in-the-wall restaurants near Shiro Meda market serving the best shiro wot, tibs, and injera in the city. This is where locals eat — no menus, no English, just incredible food at unbeatable prices.",
		category: "food",
		budgetTier: "local",
		stars: 4,
		proximityToAirport: "far",
		estimatedMinutesFromAirport: 45,
		address: "Shiro Meda, Addis Ababa",
		tips: [
			"Just say 'shiro' or 'tibs' and point — they'll sort you out",
			"Bring small bills (10–50 birr notes)",
			"Visit during lunch rush for the freshest and most lively experience",
		],
		priceRange: "$1–3 per person",
		sourceBlogs: ["beyondbabeesh.com"],
	},
	{
		id: "totot-restaurant",
		name: "Totot Restaurant",
		description:
			"A beloved local favorite in the Bole area known for traditional fasting food and generous portions. The beyaynetu (mixed vegetable platter) is legendary among locals. Unpretentious atmosphere with incredible flavors.",
		category: "food",
		budgetTier: "local",
		stars: 3,
		proximityToAirport: "close",
		estimatedMinutesFromAirport: 15,
		address: "Bole, Addis Ababa",
		tips: [
			"Wednesday and Friday fasting menus are exceptional",
			"Very crowded at lunch — arrive early",
			"Cash only",
		],
		priceRange: "$1–4 per person",
		sourceBlogs: ["local recommendations"],
	},

	// ═══════════════════════════════════════════
	// COFFEE
	// ═══════════════════════════════════════════
	{
		id: "tomoca-coffee",
		name: "Tomoca Coffee",
		description:
			"Legendary Ethiopian coffee institution since 1953. A no-frills standing-room cafe where locals and visitors share perfect macchiatos. The roasted beans are famous nationwide. This is where Ethiopia's coffee culture lives and breathes.",
		category: "coffee",
		budgetTier: "local",
		stars: 5,
		proximityToAirport: "far",
		estimatedMinutesFromAirport: 40,
		address: "Piazza, Addis Ababa",
		tips: [
			"Get the macchiato — it's what everyone orders",
			"Buy a bag of their freshly roasted beans as a souvenir",
			"Standing room only — embrace the experience",
		],
		priceRange: "$0.50–2",
		sourceBlogs: ["museumofwander.com", "trainsplanesandtuktuks.com"],
	},
	{
		id: "garden-of-coffee",
		name: "Garden of Coffee",
		description:
			"Upscale coffee experience offering beans from every Ethiopian growing region. Beautiful tasting room with knowledgeable baristas who guide you through the different regional profiles. Perfect for coffee enthusiasts who want to understand Ethiopian coffee.",
		category: "coffee",
		budgetTier: "moderate",
		stars: 5,
		proximityToAirport: "moderate",
		estimatedMinutesFromAirport: 25,
		address: "Bole, Addis Ababa",
		tips: [
			"Do the coffee tasting flight — try Yirgacheffe, Sidamo, and Harrar",
			"Great gifts shop with premium packaged beans",
			"Ask about the coffee ceremony experience",
		],
		priceRange: "$3–8",
		sourceBlogs: ["tripadvisor.com", "lonelyplanet.com"],
	},
	{
		id: "kaldi-coffee",
		name: "Kaldi's Coffee",
		description:
			"Ethiopia's answer to Starbucks — a modern café chain with excellent coffee, pastries, and Wi-Fi. Multiple locations across the city make it convenient for a quick stop. Named after the legendary goatherd who discovered coffee.",
		category: "coffee",
		budgetTier: "moderate",
		stars: 3,
		proximityToAirport: "close",
		estimatedMinutesFromAirport: 10,
		address: "Multiple locations (Bole, Airport area)",
		tips: [
			"The Bole branch near the airport is great for a pre-flight coffee",
			"Try the spiced latte for something unique",
			"Free Wi-Fi available",
		],
		priceRange: "$2–5",
		sourceBlogs: ["tripadvisor.com"],
	},

	// ═══════════════════════════════════════════
	// NIGHTLIFE
	// ═══════════════════════════════════════════
	{
		id: "jazzamba-lounge",
		name: "Jazzamba Lounge",
		description:
			"Premier jazz venue in Addis Ababa featuring live Ethio-jazz performances. Intimate atmosphere with craft cocktails and an appreciation for Ethiopia's unique contribution to world jazz (Mulatu Astatke's legacy). A sophisticated night out.",
		category: "nightlife",
		budgetTier: "luxury",
		stars: 5,
		proximityToAirport: "moderate",
		estimatedMinutesFromAirport: 25,
		address: "Bole, Addis Ababa",
		tips: [
			"Live performances usually start after 9 PM",
			"Arrive early for the best seats",
			"Try the tej (honey wine) cocktails",
		],
		priceRange: "$10–25 per person",
		sourceBlogs: ["lonelyplanet.com", "tripadvisor.com"],
	},
	{
		id: "h2o-lounge",
		name: "H2O Lounge & Club",
		description:
			"One of Addis Ababa's hottest nightclubs, popular with young professionals and expats. Modern sound system, international DJs on weekends, and a rooftop terrace. The party doesn't start until midnight.",
		category: "nightlife",
		budgetTier: "luxury",
		stars: 4,
		proximityToAirport: "moderate",
		estimatedMinutesFromAirport: 20,
		address: "Bole, Addis Ababa",
		tips: [
			"Weekends (Thu–Sat) are the best nights",
			"Dress code is smart casual — no shorts or flip-flops",
			"VIP tables available for groups",
		],
		priceRange: "$10–30 per person",
		sourceBlogs: ["tripadvisor.com"],
	},
	{
		id: "black-rose-bar",
		name: "Black Rose Bar",
		description:
			"Trendy cocktail bar with a moody, intimate atmosphere. Known for its creative mixology and live acoustic sets on certain nights. A great pre-club stop or a relaxed evening destination.",
		category: "nightlife",
		budgetTier: "moderate",
		stars: 4,
		proximityToAirport: "moderate",
		estimatedMinutesFromAirport: 25,
		address: "Bole, Addis Ababa",
		tips: [
			"The cocktail menu changes seasonally",
			"Thursday nights often have live music",
			"Cozy and intimate — not a large venue",
		],
		priceRange: "$5–15 per person",
		sourceBlogs: ["tripadvisor.com"],
	},
	{
		id: "bole-tej-houses",
		name: "Local Tej Houses (Tej Bet)",
		description:
			"Traditional Ethiopian honey wine bars where locals gather to drink tej from berele glasses. No-frills, plastic chairs, and the most authentic nightlife experience in the city. A cultural immersion that most tourists miss.",
		category: "nightlife",
		budgetTier: "local",
		stars: 4,
		proximityToAirport: "close",
		estimatedMinutesFromAirport: 15,
		address: "Various locations, Addis Ababa",
		tips: [
			"Tej is sweet but deceptively strong — pace yourself",
			"Ask a local to recommend their favorite tej bet",
			"No food served — eat before you go",
		],
		priceRange: "$1–3 per person",
		sourceBlogs: ["lonelyplanet.com"],
	},

	// ═══════════════════════════════════════════
	// CULTURAL SITES
	// ═══════════════════════════════════════════
	{
		id: "national-museum",
		name: "National Museum of Ethiopia",
		description:
			"Home to 'Lucy' (Dinknesh), the 3.2-million-year-old hominid fossil that changed our understanding of human origins. The museum also houses ancient artifacts, royal treasures, religious art, and ethnographic collections spanning Ethiopia's rich history.",
		category: "cultural",
		budgetTier: "local",
		stars: 5,
		proximityToAirport: "far",
		estimatedMinutesFromAirport: 35,
		address: "King George VI Street, Addis Ababa",
		tips: [
			"Lucy is on the basement level — don't miss her",
			"Hire a guide at the entrance for deeper context (100–200 birr)",
			"Allow at least 1.5–2 hours for a thorough visit",
		],
		priceRange: "Entry: ~50 birr ($0.40)",
		sourceBlogs: ["museumofwander.com", "beyondbabeesh.com"],
	},
	{
		id: "holy-trinity-cathedral",
		name: "Holy Trinity Cathedral",
		description:
			"The largest Ethiopian Orthodox cathedral in the country and the burial place of Emperor Haile Selassie I. Stunning stained glass windows, intricate murals, and a peaceful courtyard. A deeply significant spiritual and historical site.",
		category: "cultural",
		budgetTier: "local",
		stars: 5,
		proximityToAirport: "far",
		estimatedMinutesFromAirport: 40,
		address: "Arat Kilo, Addis Ababa",
		tips: [
			"Dress modestly — shoulders and knees covered",
			"Remove shoes before entering the inner sanctuary",
			"Visit on a Sunday morning for an unforgettable service experience",
		],
		priceRange: "Entry: ~100 birr ($0.80)",
		sourceBlogs: ["museumofwander.com", "trainsplanesandtuktuks.com"],
	},
	{
		id: "red-terror-museum",
		name: "Red Terror Martyrs Memorial Museum",
		description:
			"A sobering and powerful museum documenting the Derg regime's atrocities (1974–1991). Free entry. The exhibits include personal belongings, photographs, and testimonials from survivors. An essential visit for understanding modern Ethiopian history.",
		category: "cultural",
		budgetTier: "local",
		stars: 5,
		proximityToAirport: "moderate",
		estimatedMinutesFromAirport: 30,
		address: "Meskel Square area, Addis Ababa",
		tips: [
			"Free entry — donations appreciated",
			"Emotionally intense — prepare yourself",
			"Guides available who lived through the period",
		],
		priceRange: "Free",
		sourceBlogs: ["lonelyplanet.com", "tripadvisor.com"],
	},
	{
		id: "unity-park",
		name: "Unity Park",
		description:
			"Located within the grounds of the National Palace, this modern park features a zoo, botanical gardens, heritage pavilions, and historical structures from Ethiopia's imperial past. Opened in 2019 as part of PM Abiy Ahmed's beautification project.",
		category: "cultural",
		budgetTier: "moderate",
		stars: 4,
		proximityToAirport: "far",
		estimatedMinutesFromAirport: 40,
		address: "National Palace, Arat Kilo, Addis Ababa",
		tips: [
			"Book tickets online in advance — they sell out",
			"The throne room and banquet hall are highlights",
			"Allow 2–3 hours for the full experience",
		],
		priceRange: "$8–15",
		sourceBlogs: ["hulunem.com", "tripadvisor.com"],
	},
	{
		id: "st-george-cathedral",
		name: "St. George's Cathedral & Museum",
		description:
			"Octagonal-shaped cathedral built to commemorate Ethiopia's victory over Italy at the Battle of Adwa (1896). Features beautiful paintings by Afewerk Tekle and a museum with imperial crowns, crosses, and historical artifacts.",
		category: "cultural",
		budgetTier: "local",
		stars: 4,
		proximityToAirport: "far",
		estimatedMinutesFromAirport: 40,
		address: "Piazza, Addis Ababa",
		tips: [
			"The museum inside is worth the extra ticket",
			"Great photo opportunities from the exterior",
			"Combine with a visit to nearby Piazza and Tomoca Coffee",
		],
		priceRange: "Entry: ~100 birr ($0.80)",
		sourceBlogs: ["addisababatour.com", "tripadvisor.com"],
	},
	{
		id: "entoto-maryam-church",
		name: "Entoto Maryam Church",
		description:
			"Historic church perched atop Entoto Mountain, where Emperor Menelik II was crowned. The adjacent museum showcases imperial artifacts and the small palace gives insight into Ethiopia's royal history. The eucalyptus-forested setting is serene.",
		category: "cultural",
		budgetTier: "local",
		stars: 4,
		proximityToAirport: "far",
		estimatedMinutesFromAirport: 50,
		address: "Entoto Mountain, Addis Ababa",
		tips: [
			"Combine with a hike on Entoto Mountain trails",
			"Bring a jacket — it's significantly cooler at the top",
			"The panoramic city views are spectacular on clear days",
		],
		priceRange: "Entry: ~50 birr ($0.40)",
		sourceBlogs: ["beyondbabeesh.com", "escapewithannualleave.com"],
	},

	// ═══════════════════════════════════════════
	// PARKS & NATURE
	// ═══════════════════════════════════════════
	{
		id: "entoto-natural-park",
		name: "Entoto Natural Park",
		description:
			"A sprawling park on Entoto Mountain offering hiking trails, cycling paths, and panoramic views of the entire city. The eucalyptus forests provide fresh air away from the city bustle. Multiple viewpoints, a canopy walk, and picnic areas.",
		category: "parks",
		budgetTier: "moderate",
		stars: 5,
		proximityToAirport: "far",
		estimatedMinutesFromAirport: 45,
		address: "Entoto Mountain, Addis Ababa",
		tips: [
			"The canopy walk is a highlight — book in advance",
			"Best visited in the morning for clear views",
			"Bring layers — the altitude makes it chilly",
		],
		priceRange: "$3–8 entry",
		sourceBlogs: [
			"beyondbabeesh.com",
			"escapewithannualleave.com",
			"addisababatour.com",
		],
	},
	{
		id: "friendship-park",
		name: "Friendship Park (Yefiqir Maydacha)",
		description:
			"A beautifully landscaped urban park near Meskel Square with walking paths, flower gardens, and a small lake. A peaceful retreat in the heart of the city, popular with families and joggers. Offers great sunset views.",
		category: "parks",
		budgetTier: "local",
		stars: 3,
		proximityToAirport: "moderate",
		estimatedMinutesFromAirport: 30,
		address: "Near Meskel Square, Addis Ababa",
		tips: [
			"Best visited in late afternoon for golden hour photos",
			"Vendors sell roasted barley and snacks at the entrance",
			"Great for a relaxing break between sightseeing",
		],
		priceRange: "Free – $1",
		sourceBlogs: ["local recommendations"],
	},
	{
		id: "bihere-tsige-park",
		name: "Bihere Tsige Park",
		description:
			"One of Addis Ababa's oldest and most popular recreational parks. Features a swimming pool, playgrounds, and lush green spaces. A favorite weekend destination for local families. Low-key and authentically Ethiopian.",
		category: "parks",
		budgetTier: "local",
		stars: 3,
		proximityToAirport: "moderate",
		estimatedMinutesFromAirport: 25,
		address: "Kazanchis, Addis Ababa",
		tips: [
			"The swimming pool is refreshing on hot days",
			"Weekdays are much quieter than weekends",
			"Cheap snack vendors inside the park",
		],
		priceRange: "$0.50–2",
		sourceBlogs: ["local recommendations"],
	},

	// ═══════════════════════════════════════════
	// SHOPPING
	// ═══════════════════════════════════════════
	{
		id: "merkato",
		name: "Merkato",
		description:
			"The largest open-air market in Africa. A sprawling, chaotic, colorful labyrinth of stalls selling everything from spices and textiles to electronics and livestock. Divided into sections — the spice market and recycling area are must-sees. An overwhelming but unforgettable sensory experience.",
		category: "shopping",
		budgetTier: "local",
		stars: 5,
		proximityToAirport: "far",
		estimatedMinutesFromAirport: 45,
		address: "Merkato, Addis Ababa",
		tips: [
			"Go with a local guide — it's massive and easy to get lost",
			"Haggle everything — start at 50% of the asking price",
			"Watch your pockets — pickpockets are active",
			"The spice section is the most photogenic",
		],
		priceRange: "Items from $0.50 and up",
		sourceBlogs: [
			"museumofwander.com",
			"beyondbabeesh.com",
			"addisababatour.com",
		],
	},
	{
		id: "shiro-meda-market",
		name: "Shiro Meda Market",
		description:
			"The go-to market for traditional Ethiopian textiles, hand-woven habesha kemis dresses, scarves, and shawls. Much more tourist-friendly than Merkato, with friendly vendors and a relaxed atmosphere. Known locally as 'Chiromeda'.",
		category: "shopping",
		budgetTier: "moderate",
		stars: 4,
		proximityToAirport: "far",
		estimatedMinutesFromAirport: 45,
		address: "Shiro Meda, Addis Ababa",
		tips: [
			"Get a custom habesha kemis made — takes 2–3 days",
			"Prices are generally fair but mild haggling is expected",
			"Combine with a visit to nearby Entoto Mountain",
		],
		priceRange: "$5–50 per item",
		sourceBlogs: ["beyondbabeesh.com", "addisababatour.com"],
	},
	{
		id: "bole-medhanealem-area",
		name: "Bole Medhanealem Shopping Area",
		description:
			"Modern shopping district around the Bole Medhanealem Church with boutiques, souvenir shops, and craft stores. More curated and upscale than the markets. Great for last-minute gift shopping before a flight.",
		category: "shopping",
		budgetTier: "moderate",
		stars: 3,
		proximityToAirport: "close",
		estimatedMinutesFromAirport: 15,
		address: "Bole Medhanealem, Addis Ababa",
		tips: [
			"Salem's and other curated shops have quality Ethiopian crafts",
			"Close enough to the airport for last-minute shopping",
			"Prices are fixed in most shops — no haggling needed",
		],
		priceRange: "$5–100 per item",
		sourceBlogs: ["tripadvisor.com"],
	},
];
