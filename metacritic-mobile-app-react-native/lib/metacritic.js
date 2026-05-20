const API_KEY = "07148aa0643f4adea13cc5e93a1a8412";

export async function getLatestGames() {
    try {
        const res = await fetch(
        `https://api.rawg.io/api/games?ordering=-metacritic&key=${API_KEY}&page_size=24`
        );
        const json = await res.json();

        return json.results.map((item) => ({
        slug: item.slug,
        title: item.name,
        score: item.metacritic ?? "N/A",
        description: item.genres.map((g) => g.name).join(", "),
        image: item.background_image,
        }));
    } catch (error) {
        console.error("Error:", error);
        return [];
    }
}