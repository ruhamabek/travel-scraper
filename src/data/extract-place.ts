import { createServerFn } from "@tanstack/react-start";
import type { Place } from "./types";
import { GoogleGenAI } from "@google/genai";

export const extractPlaceFromContent = createServerFn({
	method: "POST",
}).handler(async (ctx) => {
	const payload = ctx as any;
	const content = payload.data?.content || payload.content;

	if (!content) {
		throw new Error("No content provided for extraction");
	}

	const apiKey = process.env.GEMINI_API_KEY;
	if (!apiKey) {
		throw new Error("GEMINI_API_KEY is not set in environment variables");
	}

	try {
		const ai = new GoogleGenAI({ apiKey });

		const prompt = `Extract details for a single place from the provided travel content. 
Return ONLY a JSON object with the following structure, no markdown formatting (no \`\`\`json), no explanations:
{
  "name": "string",
  "description": "string (one or two sentences)",
  "category": "food" | "nightlife" | "parks" | "cultural" | "shopping" | "coffee",
  "budgetTier": "luxury" | "moderate" | "local",
  "stars": 1 | 2 | 3 | 4 | 5,
  "proximityToAirport": "close" | "moderate" | "far",
  "estimatedMinutesFromAirport": number,
  "address": "string",
  "tips": ["string", "string"],
  "priceRange": "string"
}
If multiple places are mentioned, extract the most prominent one.`;

		const chat = ai.chats.create({
			model: "gemini-2.5-flash",  
			history: [
				{
					role: "model",
					parts: [
						{
							text: `You are a webscraper helper that extracts data from HTML or text. 
The response should always be *only* the extracted data as a JSON object, 
without any explanations or extra words. 
If no data is found, return an empty JSON object. 
Ensure the output is valid JSON (no markdown formatting).`,
						},
					],
				},
				{ role: "user", parts: [{ text: prompt }] },
				{ role: "user", parts: [{ text: content }] },
			],
		});

		const response = await chat.sendMessage({
			message: "Extract the data now based on the prompt.",
		});

		const resultText = response.text;
		if (!resultText) {
			throw new Error("Empty response from Gemini");
		}

 		const cleanResultText = resultText.replace(/```json|```/g, "").trim();
		const extractedData = JSON.parse(cleanResultText);

		return extractedData as Partial<Place>;
	} catch (error: any) {
		console.error("Gemini Extraction Error:", error);
		if (error instanceof Error) {
			throw new Error(`AI Extraction failed: ${error.message}`);
		}
		throw new Error("AI Extraction failed with an unknown error");
	}
});
