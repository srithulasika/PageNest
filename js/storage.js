const STORAGE_KEY = "pagenest-reading-list";

function getReadingList() {
    const savedBooks = localStorage.getItem(STORAGE_KEY);

    try {
        return savedBooks ? JSON.parse(savedBooks) : [];
    } catch (error) {
        console.error("Unable to read saved reading list:", error);
        return [];
    }
}

function saveReadingList(books) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function addToReadingList(book) {
    const readingList = getReadingList();

    const alreadyExists = readingList.some(
        (savedBook) => savedBook.key === book.key
    );

    if (alreadyExists) {
        return false;
    }

    readingList.push({
        ...book,
        status: "Want to Read"
    });

    saveReadingList(readingList);

    return true;
}

function removeFromReadingList(bookKey) {
    const readingList = getReadingList();

    const updatedList = readingList.filter(
        (book) => book.key !== bookKey
    );

    saveReadingList(updatedList);
}

function updateReadingStatus(bookKey, newStatus) {
    const readingList = getReadingList();

    const updatedList = readingList.map((book) => {
        if (book.key === bookKey) {
            return {
                ...book,
                status: newStatus
            };
        }

        return book;
    });

    saveReadingList(updatedList);
}

function updateReadingProgress(bookKey, totalPages, completedPages) {
    const readingList = getReadingList();

    const updatedList = readingList.map((book) => {
        if (book.key === bookKey) {
            return {
                ...book,
                totalPages: totalPages,
                completedPages: completedPages
            };
        }

        return book;
    });

    saveReadingList(updatedList);
}