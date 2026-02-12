# Travel Scraper & Guide

A premium AI-powered application built with **TanStack React Start**, **Tailwind CSS**, and **Google Gemini** to curate travel guides from blogs.

## 🚀 Features

- **AI Scraping & Extraction**: Paste any travel blog URL, and the app uses **Playwright** to scrape the content and **Gemini 2.0 Flash** to automatically extract structured data (Names, Descriptions, Tips, Pricing, Category, etc.).
- **Interactive Guide**: Browse curated places with a high-performance grid, advanced filtering (Category, Budget, Airport Proximity), and real-time search.
- **Magic Auto-fill**: Automate the data entry process using AI to pre-populate guided place forms from scraped text.
- **Markdown Export**: Generate beautifully formatted Markdown summaries of your guide for easy sharing or publishing.
- **Premium UI**: Sleek, glassmorphic design system using Tailwind CSS and Lucide icons.

## 🛠 Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start/latest) (Full-stack React)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI**: [Google Generative AI (Gemini SDK)](https://aistudio.google.com/)
- **Scraper**: [Playwright](https://playwright.dev/)
- **State Management**: React Hooks + TanStack Router
- **Icons**: [Lucide React](https://lucide.dev/)

## 🏁 Getting Started

### Prerequisites

- [Bun](https://bun.com/) installed.
- A **Google AI API Key** (get it from [Google AI Studio](https://aistudio.google.com/)).

### Installation

1.  **Install dependencies**
    ```bash
    bun install
    ```
2.  **Setup Environment**
    Create a `.env` file in the root directory:
    ```env
    GEMINI_API_KEY=your_api_key_here
    ```
3.  **Run Development Server**
    ```bash
    bun dev
    ```
    Open `http://localhost:3000` to see the app.

## 📁 Project Structure

- `src/routes`: File-based routing and page components.
- `src/components`: Reusable UI components (Tailwind-powered).
- `src/data`: Server functions for scraping, AI extraction, and storage logic.
- `src/data/scraped-places.json`: Local storage for curated guide data.

## 📜 License

MIT
