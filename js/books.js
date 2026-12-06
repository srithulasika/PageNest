let allBooks = [];
let currentBooks = [];
let currentPage = 1;
const booksPerPage = 12;

function displayBooks(books) {
  const bookList = document.querySelector("#book-list");

  bookList.innerHTML = "";

  currentBooks = books;

  if (books.length === 0) {
    const message = document.createElement("p");
    message.classList.add("no-books-message");
    const selectedSubject = document.querySelector("#subject-filter").value;

    message.textContent = selectedSubject
      ? `No books found in ${selectedSubject}. Try another subject.`
      : "No books found. Try a different title or author.";

    bookList.append(message);
    displayPagination(0);
    return;
  }

  const startIndex = (currentPage - 1) * booksPerPage;
  const endIndex = startIndex + booksPerPage;

  const booksToDisplay = books.slice(startIndex, endIndex);

  booksToDisplay.forEach((book) => {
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

  displayPagination(books.length);
}

function displayPagination(totalBooks) {
  const pagination = document.querySelector("#pagination");

  pagination.innerHTML = "";

  const resultsCount = document.querySelector("#results-count");

  if (totalBooks === 0) {
    resultsCount.textContent = "";
    return;
  }

  const startItem = (currentPage - 1) * booksPerPage + 1;
  const endItem = Math.min(currentPage * booksPerPage, totalBooks);

  resultsCount.textContent = `Showing ${startItem}–${endItem} of ${totalBooks} books`;

  const totalPages = Math.ceil(totalBooks / booksPerPage);

  if (totalPages <= 1) {
    return;
  }

  // Previous button
  const previousButton = document.createElement("button");
  previousButton.textContent = "Previous";
  previousButton.disabled = currentPage === 1;

  previousButton.addEventListener("click", () => {
    currentPage--;
    displayBooks(currentBooks);
  });

  pagination.append(previousButton);

  // Page number buttons
  for (let page = 1; page <= totalPages; page++) {
    const pageButton = document.createElement("button");

    pageButton.textContent = page;

    if (page === currentPage) {
      pageButton.classList.add("active");
    }

    pageButton.addEventListener("click", () => {
      currentPage = page;
      displayBooks(currentBooks);
    });

    pagination.append(pageButton);
  }

  // Next button
  const nextButton = document.createElement("button");
  nextButton.textContent = "Next";
  nextButton.disabled = currentPage === totalPages;

  nextButton.addEventListener("click", () => {
    currentPage++;
    displayBooks(currentBooks);
  });

  pagination.append(nextButton);
}

function filterBooks() {
  const searchInput = document
    .querySelector("#search-input")
    .value.toLowerCase()
    .trim();

  const selectedSubject = document.querySelector("#subject-filter").value;

  const filteredBooks = allBooks.filter((book) => {
    const title = book.title || "";
    const author = book.author_name?.join(" ") || "";

    const matchesSearch =
      title.toLowerCase().includes(searchInput) ||
      author.toLowerCase().includes(searchInput);

    const matchesSubject =
      !selectedSubject ||
      book.subject?.some((subject) =>
        subject.toLowerCase().includes(selectedSubject),
      );

    return matchesSearch && matchesSubject;
  });

  currentPage = 1;
  displayBooks(filteredBooks);
}

async function loadBooks() {
  const loading = document.querySelector("#loading");
  const errorMessage = document.querySelector("#error-message");

  loading.hidden = false;
  errorMessage.textContent = "";

  try {
    allBooks = await fetchBooks();
    displayBooks(allBooks);
  } catch (error) {
    console.error(error);
    errorMessage.textContent = "Unable to load books. Please try again.";
  } finally {
    loading.hidden = true;
  }
}

document.querySelector("#search-input").addEventListener("input", filterBooks);

document
  .querySelector("#subject-filter")
  .addEventListener("change", filterBooks);

loadBooks();
