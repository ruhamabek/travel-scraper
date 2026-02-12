import { createServerFn } from "@tanstack/react-start";
 
export type SourceMapping = {
	url: string;
	places: string[];
};

export const getScrapedPlaces = createServerFn({
	method: "GET",
}).handler(async () => {
	const { getScrapedPlacesIO } = await import("./place-storage.server");
	return getScrapedPlacesIO();
});

export const addScrapedPlace = createServerFn({
	method: "POST",
}).handler(async (ctx) => {
	const payload = ctx as any;
	const place = payload.data || payload;
	const { addScrapedPlaceIO } = await import("./place-storage.server");
	return addScrapedPlaceIO(place);
});

export const deleteScrapedPlace = createServerFn({
	method: "POST",
}).handler(async (ctx) => {
	const payload = ctx as any;
	const id = payload.data?.id || payload.id;
	const { deleteScrapedPlaceIO } = await import("./place-storage.server");
	return deleteScrapedPlaceIO(id);
});

export const getAllPlaces = createServerFn({
	method: "GET",
}).handler(async () => {
	const { getAllPlacesIO } = await import("./place-storage.server");
	return getAllPlacesIO();
});


export const getSourceMappings = createServerFn({
	method: "GET",
}).handler(async () => {
	const { getSourceMappingsIO } = await import("./place-storage.server");
	return getSourceMappingsIO();
});

 

