import axios from 'axios';

// NOTE: TasteDive API often requires a proxy for frontend requests due to CORS.
// If you encounter CORS issues, you may need to use a proxy service.
const API_KEY = "1069611-Annapurn-7F8F23E4";
const BASE_URL = "https://tastedive.com/api/similar";

const tasteDive = axios.create({
    baseURL: BASE_URL,
});

export const getSimilarMedia = async (query = 'movies', type = 'movie') => {
    try {
        const params = new URLSearchParams({
            q: query,
            type: type,
            k: API_KEY,
            info: 1,
            limit: 10
        }).toString();

        const targetUrl = `${BASE_URL}?${params}`;
        const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`;

        const response = await axios.get(proxyUrl);
        // Handle both cases as some versions of TasteDive API differ
        const similar = response.data.similar || response.data.Similar;
        return similar ? (similar.results || similar.Results || []) : [];
    } catch (error) {
        console.error("TasteDive API Error:", error);
        return [];
    }
};

export const getYoutubeThumbnail = (yID) => {
    return yID ? `https://img.youtube.com/vi/${yID}/maxresdefault.jpg` : '';
};

export default tasteDive;
