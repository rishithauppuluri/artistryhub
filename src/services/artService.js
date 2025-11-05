import axios from "axios";

const ACCESS_KEY = "zbKsx4WK4WP41WUuDUdEeZfgfSid_oikyqPmhIy4O44"; // ✅ your Unsplash Access Key

export async function fetchArtworks() {
    try {
        const res = await axios.get("https://api.unsplash.com/search/photos", {
            params: {
                query: "art paintings abstract digitalart", // search keywords
                per_page: 20,
                orientation: "landscape",
            },
            headers: {
                Authorization: `Client-ID ${ACCESS_KEY}`,
            },
        });

        // Map Unsplash data to your gallery format
        return res.data.results.map((img, i) => ({
            id: img.id,
            title: img.alt_description
                ? img.alt_description.charAt(0).toUpperCase() +
                img.alt_description.slice(1)
                : `Artwork ${i + 1}`,
            artist: img.user.name || "Unknown Artist",
            price: Math.floor(Math.random() * 10000) + 1000,
            image: img.urls.regular,
            description:
                img.description ||
                "A creative piece of digital art fetched from Unsplash.",
            rating: Math.floor(Math.random() * 5) + 1,
        }));
    } catch (error) {
        console.error("Error fetching artworks:", error);
        return [];
    }
}

export async function fetchArtworkById(id) {
    try {
        const res = await axios.get(`https://api.unsplash.com/photos/${id}`, {
            headers: { Authorization: `Client-ID ${ACCESS_KEY}` },
        });

        const img = res.data;
        return {
            id: img.id,
            title: img.alt_description || "Untitled Artwork",
            artist: img.user.name || "Creative Artist",
            price: Math.floor(Math.random() * 10000) + 1000,
            image: img.urls.full,
            description:
                img.description || "A beautiful art image fetched from Unsplash.",
            rating: Math.floor(Math.random() * 5) + 1,
        };
    } catch (error) {
        console.error("Error fetching artwork details:", error);
        return null;
    }
}
