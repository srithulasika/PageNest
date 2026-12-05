
const API_URL = "https://openlibrary.org/search.json";

async function fetchBooks() {
    const response = await fetch(
        `${API_URL}?q=fiction&fields=key,title,author_name,cover_i,first_publish_year&limit=20`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch books");
    }

    const data = await response.json();

    return data.docs;
}
