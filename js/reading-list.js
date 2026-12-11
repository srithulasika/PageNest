let currentFilter = "All";

// Display Reading List
function displayReadingList() {
  const readingListContainer = document.querySelector(
    "#reading-list-container",
  );

  const readingList = getReadingList();

  // Filter Books
  const filteredBooks =
    currentFilter === "All"
      ? readingList
      : readingList.filter((book) => book.status === currentFilter);

  readingListContainer.innerHTML = "";

  if (filteredBooks.length === 0) {
    const emptyMessage = document.createElement("p");

    emptyMessage.textContent =
      readingList.length === 0
        ? "Your reading list is empty. Explore books and add your favorites!"
        : `No books found in "${currentFilter}".`;

    emptyMessage.classList.add("empty-reading-list");

    readingListContainer.append(emptyMessage);
    return;
  }

  filteredBooks.forEach((book) => {
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");

    // Book Cover
    const cover = document.createElement("img");

    cover.classList.add("book-cover");
    cover.alt = `Cover of ${book.title || "book"}`;

    if (book.cover_i) {
      cover.src = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;

      cover.onerror = () => {
        const placeholder = document.createElement("div");

        placeholder.classList.add("book-cover-placeholder");
        placeholder.textContent = "Cover Unavailable";

        cover.replaceWith(placeholder);
      };

      bookCard.append(cover);
    } else {
      const placeholder = document.createElement("div");

      placeholder.classList.add("book-cover-placeholder");
      placeholder.textContent = "Cover Unavailable";

      bookCard.append(placeholder);
    }

    // Book Title
    const title = document.createElement("h3");
    title.textContent = book.title || "Unknown Title";

    // Book Author
    const author = document.createElement("p");

    author.textContent = book.author_name?.join(", ") || "Unknown Author";

    // Current Reading Status
    const status = document.createElement("p");

    status.textContent = `Status: ${book.status}`;

    // Reading Status Dropdown
    const statusSelect = document.createElement("select");

    statusSelect.classList.add("reading-status");

    statusSelect.setAttribute(
      "aria-label",
      `Reading status for ${book.title || "book"}`,
    );

    const statuses = ["Want to Read", "Currently Reading", "Completed"];

    statuses.forEach((item) => {
      const option = document.createElement("option");

      option.value = item;
      option.textContent = item;

      if (item === book.status) {
        option.selected = true;
      }

      statusSelect.append(option);
    });

    statusSelect.addEventListener("change", () => {
      updateReadingStatus(book.key, statusSelect.value);

      displayReadingList();
      displayReadingStatistics();
    });

    // Individual Reading Progress
    if (book.status === "Currently Reading") {
      const progressSection = document.createElement("div");
      progressSection.classList.add("book-progress");

      const progressInstruction = document.createElement("p");
      progressInstruction.textContent =
        "Update your progress by pressing Enter or clicking outside.";
      progressInstruction.classList.add("progress-instruction");

      // Total Pages Input
      const totalPagesInput = document.createElement("input");

      totalPagesInput.type = "number";
      totalPagesInput.min = "1";
      totalPagesInput.placeholder = "Total pages";
      totalPagesInput.setAttribute("aria-label", "Total pages");
      totalPagesInput.value = book.totalPages || "";

      // Completed Pages Input
      const completedPagesInput = document.createElement("input");

      completedPagesInput.type = "number";
      completedPagesInput.min = "0";
      completedPagesInput.placeholder = "Pages completed";
      completedPagesInput.setAttribute("aria-label", "Pages completed");
      completedPagesInput.value = book.completedPages || "";

      // Calculate Progress Percentage
      const progressPercentage = book.totalPages
        ? Math.round((book.completedPages / book.totalPages) * 100)
        : 0;

      // Progress Text
      const progressText = document.createElement("p");

      progressText.textContent = `Reading Progress: ${progressPercentage}%`;

      // Progress Bar
      const progressBar = document.createElement("div");
      progressBar.classList.add("book-progress-bar");

      const progressFill = document.createElement("div");
      progressFill.classList.add("book-progress-fill");

      progressFill.style.width = `${progressPercentage}%`;

      progressBar.append(progressFill);

      // Save Reading Progress
      function saveProgress() {
        if (totalPagesInput.value.trim() === "") {
          alert("Please enter the total number of pages.");
          totalPagesInput.focus();
          return;
        }

        if (completedPagesInput.value.trim() === "") {
          alert("Please enter the number of completed pages.");
          completedPagesInput.focus();
          return;
        }

        const totalPages = Number(totalPagesInput.value);
        const completedPages = Number(completedPagesInput.value);

        if (!Number.isInteger(totalPages)) {
          alert("Total pages must be a valid whole number.");
          totalPagesInput.focus();
          return;
        }

        if (totalPages < 1) {
          alert("Total pages must be at least 1.");
          totalPagesInput.focus();
          return;
        }

        if (!Number.isInteger(completedPages)) {
          alert("Completed pages must be a valid whole number.");
          completedPagesInput.focus();
          return;
        }

        if (completedPages < 0) {
          alert("Completed pages cannot be negative.");
          completedPagesInput.focus();
          return;
        }

        if (completedPages > totalPages) {
          alert("Completed pages cannot exceed total pages.");
          completedPagesInput.focus();
          return;
        }

        updateReadingProgress(book.key, totalPages, completedPages);

        displayReadingList();
      }

      totalPagesInput.addEventListener("change", saveProgress);
      completedPagesInput.addEventListener("change", saveProgress);

      progressSection.append(
        progressInstruction,
        totalPagesInput,
        completedPagesInput,
        progressText,
        progressBar,
      );

      bookCard.append(progressSection);
    }

    // Remove Button
    const removeButton = document.createElement("button");

    removeButton.textContent = "Remove";
    removeButton.classList.add("remove-book-btn");

    removeButton.addEventListener("click", () => {
      removeFromReadingList(book.key);

      displayReadingList();
      displayReadingStatistics();
    });

    // Add Elements to Book Card
    bookCard.append(title, author, status, statusSelect, removeButton);

    readingListContainer.append(bookCard);
  });
}

// Reading List Filter Buttons
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    displayReadingList();
  });
});

// Display Reading Statistics
function displayReadingStatistics() {
  const readingList = getReadingList();

  const totalBooks = readingList.length;

  const wantToRead = readingList.filter(
    (book) => book.status === "Want to Read",
  ).length;

  const currentlyReading = readingList.filter(
    (book) => book.status === "Currently Reading",
  ).length;

  const completedBooks = readingList.filter(
    (book) => book.status === "Completed",
  ).length;

  // Calculate Completion Percentage
  const progressPercentage =
    totalBooks === 0 ? 0 : Math.round((completedBooks / totalBooks) * 100);

  // Update Statistics Cards
  document.querySelector("#total-books").textContent = totalBooks;

  document.querySelector("#want-to-read").textContent = wantToRead;

  document.querySelector("#currently-reading").textContent = currentlyReading;

  document.querySelector("#completed-books").textContent = completedBooks;

  // Update Progress Percentage
  document.querySelector("#progress-percentage").textContent =
    `${progressPercentage}%`;

  // Update Progress Bar
  document.querySelector("#progress-fill").style.width =
    `${progressPercentage}%`;
}

// Initial Page Loading
displayReadingList();

displayReadingStatistics();
