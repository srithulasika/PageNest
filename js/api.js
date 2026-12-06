const API_URL = "https://openlibrary.org/search.json";

const searchQueries = [
  "Harry Potter",
  "The Alchemist Paulo Coelho",
  "The Hobbit Tolkien",
  "Percy Jackson",
  "Sherlock Holmes",
  "Ponniyin Selvan Kalki",
  "The Guide R K Narayan",
  "The Blue Umbrella Ruskin Bond",
  "Wings of Fire APJ Abdul Kalam",
];

const excludedWords = [
  "study guide",
  "sparknotes",
  "cliffsnotes",
  "poster",
  "summary",
  "gradesaver",
  "classicnotes",
  "graphic novel",
  "collection/set",
  "some aspects",
  "biography",
  "the pilgrimage",
  "by the river piedra",
  "series) 1-7",
];

const excludedAuthors = [
  "summary station",
  "gradesaver",
  "sparknotes",
  "cliffsnotes",
  "anthony arroyo",
  "john coleman",
  "peter pruzan",
  "charles dixon",
  "patsey gray",
  "mary-jane knight",
  "varalotti rengasamy",
  "alastair niven",
  "singh, ram sewak",
  "sushovon saha",
  "fernando morais",
];

async function fetchBooks() {
  const requests = searchQueries.map(async (query) => {
    const params = new URLSearchParams({
      q: query,
      fields: "key,title,author_name,cover_i,first_publish_year,subject",
      limit: "10",
    });

    const response = await fetch(`${API_URL}?${params}`);

    if (!response.ok) {
      throw new Error("Failed to fetch books");
    }

    const data = await response.json();

    return data.docs;
  });

  const results = await Promise.all(requests);

  const uniqueBooks = new Map();

  results.flat().forEach((book) => {
    const title = (book.title || "").toLowerCase();
    const authors = (book.author_name || []).join(" ").toLowerCase();

    const isExcludedTitle = excludedWords.some((word) => title.includes(word));

    const isExcludedAuthor = excludedAuthors.some((author) =>
      authors.includes(author),
    );

    if (book.key && !isExcludedTitle && !isExcludedAuthor) {
      uniqueBooks.set(book.key, book);
    }
  });

  return [...uniqueBooks.values()];
}
