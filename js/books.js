function displayBooks(books) {
    const bookList = document.querySelector("#book-list");

    bookList.innerHTML = "";

    books.forEach((book) => {
        const card = document.createElement("div");
        card.classList.add("book-card");

        const title = document.createElement("h3");
        title.textContent = book.title || "Unknown Title";

        const author = document.createElement("p");
        author.textContent = book.author_name?.[0] || "Unknown Author";

        const year = document.createElement("p");
        year.textContent = book.first_publish_year || "Year unavailable";

        card.append(title, author, year);


const cover = document.createElement("img");

cover.alt = `Cover of ${book.title || "book"}`;

if (book.cover_i) {
    cover.src = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;

    cover.onerror = () => {
        const placeholder = document.createElement("div");
        placeholder.classList.add("book-cover-placeholder");
        placeholder.textContent = "Cover Unavailable";
        cover.replaceWith(placeholder);
    };
} else {
    const placeholder = document.createElement("div");
    placeholder.classList.add("book-cover-placeholder");
    placeholder.textContent = "Cover Unavailable";
    card.append(placeholder);
}

if (book.cover_i) {
    card.append(cover);
}



        bookList.append(card);
    });
}


async function loadBooks() {
    const loading = document.querySelector("#loading");
    const errorMessage = document.querySelector("#error-message");

    loading.hidden = false;
    errorMessage.textContent = "";

    try {
        const books = await fetchBooks();
        displayBooks(books);
    } catch (error) {
        console.error(error);
        errorMessage.textContent = "Unable to load books. Please try again.";
    } finally {
        loading.hidden = true;
    }
}

loadBooks();

