let allBooks = [];
let currentBooks = [];
let currentPage = 1;
const booksPerPage = 12;
let previousFocusElement = null;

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

    const detailsButton = document.createElement("button");
    detailsButton.textContent = "View Details";
    detailsButton.classList.add("view-details-btn");

    detailsButton.addEventListener("click", () => {
      showBookDetails(book);
    });

    card.append(detailsButton);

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

async function showBookDetails(book) {
  const modal = document.querySelector("#book-modal");
  const modalContent = document.querySelector(".book-modal-content");
  const modalDetails = document.querySelector("#modal-book-details");

  previousFocusElement = document.activeElement;

  modal.hidden = false;
  modalContent.focus();

  modalDetails.textContent = "Loading book details...";

  modal.hidden = false;
  modalDetails.textContent = "Loading book details...";

  try {
    const response = await fetch(`https://openlibrary.org${book.key}.json`);

    if (!response.ok) {
      throw new Error("Failed to load book details");
    }

    const data = await response.json();

    const description =
      typeof data.description === "string"
        ? data.description
        : data.description?.value || "Description unavailable.";

    // Reader recommendation
    const recommendation = data.excerpts?.find(
      (item) =>
        item.comment && item.comment.toLowerCase().includes("recommend"),
    );

    const subjects =
      book.subject
        ?.filter(
          (subject) =>
            !subject.includes(":") &&
            !subject.toLowerCase().includes("language materials") &&
            !subject.includes("(Imaginary place)") &&
            !subject.toLowerCase().includes("winner"),
        )
        .slice(0, 7) || [];

    modalDetails.innerHTML = "";

    // Book cover
    const cover = document.createElement("img");
    cover.classList.add("modal-book-cover");
    cover.alt = `Cover of ${book.title || "book"}`;

    if (book.cover_i) {
      cover.src = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
    } else {
      cover.alt = "Book cover unavailable";
    }

    // Book information container
    const bookInfo = document.createElement("div");
    bookInfo.classList.add("modal-book-info");

    const title = document.createElement("h2");
    title.id = "modal-title";
    title.textContent = book.title || "Unknown Title";

    const author = document.createElement("p");
    author.classList.add("modal-author");
    author.textContent = book.author_name?.join(", ") || "Unknown Author";

    const year = document.createElement("p");
    year.classList.add("modal-year");
    year.textContent = `First Published: ${book.first_publish_year || "Year unavailable"}`;

    const descriptionHeading = document.createElement("h3");
    descriptionHeading.textContent = "About This Book";

    const bookDescription = document.createElement("p");
    bookDescription.classList.add("modal-description");
    bookDescription.textContent = description;

    // Book subjects
    const subjectsHeading = document.createElement("h3");
    subjectsHeading.textContent = "Book Subjects";

    const subjectsContainer = document.createElement("div");
    subjectsContainer.classList.add("modal-subjects");

    subjects.forEach((subject) => {
      const subjectBadge = document.createElement("span");

      subjectBadge.classList.add("subject-badge");
      subjectBadge.textContent = subject;

      subjectsContainer.append(subjectBadge);
    });

    bookInfo.append(
      title,
      author,
      year,
      descriptionHeading,
      bookDescription,
      subjectsHeading,
      subjectsContainer,
    );

    // Reader Recommendation
    if (recommendation) {
      const recommendationHeading = document.createElement("h3");
      recommendationHeading.textContent = "Reader Recommendation";

      const recommendationText = document.createElement("p");
      recommendationText.classList.add("modal-recommendation");
      recommendationText.textContent = recommendation.comment;

      bookInfo.append(recommendationHeading, recommendationText);
    }

    const addButton = document.createElement("button");
    addButton.classList.add("add-to-list-btn");

    const readingList = getReadingList();

    const alreadyAdded = readingList.some(
      (savedBook) => savedBook.key === book.key,
    );

    if (alreadyAdded) {
      addButton.textContent = "Already in Reading List";
      addButton.disabled = true;
    } else {
      addButton.textContent = "Add to Reading List";

      addButton.addEventListener("click", () => {
        const isAdded = addToReadingList(book);

        if (isAdded) {
          addButton.textContent = "Added Successfully!";
          addButton.disabled = true;
        }
      });
    }
    bookInfo.append(addButton);

    modalDetails.append(cover, bookInfo);
  } catch (error) {
    console.error(error);
    modalDetails.textContent = "Unable to load book details. Please try again.";
  }
}

const modal = document.querySelector("#book-modal");
const modalContent = document.querySelector(".book-modal-content");

function closeBookModal() {
  modal.hidden = true;

  if (previousFocusElement) {
    previousFocusElement.focus();
  }
}

document
  .querySelector("#close-modal")
  .addEventListener("click", closeBookModal);

modal.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    closeBookModal();
    return;
  }

  if (event.key === "Tab") {
    const focusableElements = modal.querySelectorAll(
      'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (!firstElement) {
      event.preventDefault();
      modalContent.focus();
      return;
    }

    if (
      event.shiftKey &&
      (document.activeElement === firstElement ||
        document.activeElement === modalContent)
    ) {
      event.preventDefault();
      lastElement.focus();
    } else if (
      !event.shiftKey &&
      document.activeElement === lastElement
    ) {
      event.preventDefault();
      firstElement.focus();
    }
  }
});

loadBooks();
