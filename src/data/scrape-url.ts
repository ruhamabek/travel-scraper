import { createServerFn } from "@tanstack/react-start";

interface ScrapedContent {
	url: string;
	title: string;
	headings: string[];
	paragraphs: string[];
	listItems: string[];
	fullText: string;
	markdown: string;
	scrapedAt: string;
}

export const scrapeUrl = createServerFn({
	method: "POST",
}).handler(async (ctx) => {
	const payload = ctx as any;
	let url = payload.url;

 	if (!url || typeof url !== "string" || url.includes("_serverFn")) {
		if (payload.data?.url) {
			url = payload.data.url;
		}
	}

	if (!url || typeof url !== "string") {
		throw new Error("A valid URL is required");
	}

	const { chromium } = await import("playwright-core");
	let browser;
	try {
		browser = await chromium.launch({
			headless: true,
			args: ["--no-sandbox", "--disable-setuid-sandbox"],
		});

		const context = await browser.newContext({
			userAgent:
				"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
		});

		const page = await context.newPage();

		await page.goto(url, {
			waitUntil: "domcontentloaded",
			timeout: 30000,
		});

 		await page.waitForTimeout(2000);

		const data = await page.evaluate(() => {
			const getTextFrom = (selector: string): string[] =>
				Array.from(document.querySelectorAll(selector))
					.map((el) => (el as HTMLElement).innerText?.trim())
					.filter((text) => text && text.length > 10);

			const title = document.title || "";

			const headings = Array.from(
				document.querySelectorAll("h1, h2, h3, h4"),
			)
				.map((el) => (el as HTMLElement).innerText?.trim())
				.filter(Boolean);

			const paragraphs = getTextFrom("p");

			const listItems = Array.from(document.querySelectorAll("li"))
				.map((el) => (el as HTMLElement).innerText?.trim())
				.filter((text) => text && text.length > 5);

 			const mainContent =
				document.querySelector("article") ||
				document.querySelector("main") ||
				document.querySelector('[role="main"]') ||
				document.body;

			const fullText = mainContent?.innerText?.trim() || "";

 			let markdown = `# ${title}\n\n`;
			headings.forEach((h) => {
				markdown += `## ${h}\n\n`;
			});
			markdown += fullText.split("\n\n").slice(0, 10).join("\n\n"); 

			return { title, headings, paragraphs, listItems, fullText, markdown };
		});

		await browser.close();

		const result: ScrapedContent = {
			url,
			title: data.title,
			headings: data.headings,
			paragraphs: data.paragraphs.slice(0, 50),
			listItems: data.listItems.slice(0, 100),
			fullText: data.fullText.slice(0, 15000),
			markdown: data.markdown,
			scrapedAt: new Date().toISOString(),
		};

		return result;
	} catch (error) {
		if (browser) {
			await browser.close();
		}
		const message =
			error instanceof Error ? error.message : "Unknown scraping error";
		throw new Error(`Failed to scrape URL: ${message}`);
	}
});

export type { ScrapedContent };
