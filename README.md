# PageNest 📚

### Discover books. Organise your reading journey.

PageNest is a responsive book discovery and reading-list management web application designed for book lovers.

It helps users discover books, search by title or author, filter books by subject, view detailed book information, and organise their personal reading collection.

Users can manage their books using three reading statuses: **Want to Read**, **Currently Reading**, and **Completed**. They can also track individual reading progress and view their overall reading statistics.

---

## 🌐 Live Demo

[Visit PageNest](https://srithulasika.github.io/PageNest/)

## 📂 GitHub Repository

[View PageNest Source Code](https://github.com/srithulasika/PageNest)

## 🎥 Project Demonstration

Watch the PageNest project demonstration video:

[Watch PageNest Project Demonstration](https://drive.google.com/file/d/1K1lzA0mL9d0KE4ONXR32EndM6U7G_5Ty/view?usp=sharing)

---

## 📸 Screenshots

### Desktop View

| Home Page | Explore Page | Reading List |
|---|---|---|
| ![Desktop Home](screenshots/desktop-home.png) | ![Desktop Explore](screenshots/desktop-explore.png) | ![Desktop Reading List](screenshots/desktop-reading-list.png) |

### Tablet View

| Home Page | Explore Page | Reading List |
|---|---|---|
| ![Tablet Home](screenshots/tablet-home.png) | ![Tablet Explore](screenshots/tablet-explore.png) | ![Tablet Reading List](screenshots/tablet-reading-list.png) |

### Mobile View

| Home Page | Explore Page | Reading List |
|---|---|---|
| ![Mobile Home](screenshots/mobile-home.png) | ![Mobile Explore](screenshots/mobile-explore.png) | ![Mobile Reading List](screenshots/mobile-reading-list.png) |

---

## ✨ Features

### 📖 Book Discovery

- Browse books using the Open Library API.
- Search books by title or author.
- Filter books by subject.
- Navigate through books using pagination.
- View detailed book information in a modal.
- Display a fallback when a book cover is unavailable.

### 📚 Reading List Management

- Add books to a personal reading list.
- Prevent duplicate books from being added.
- Remove books from the reading list.
- Organise books using three reading statuses:
  - Want to Read
  - Currently Reading
  - Completed
- Filter the reading list by reading status.

### 📊 Reading Progress Tracker

- Enter the total number of pages in a book.
- Update completed pages while reading.
- View individual book reading progress.
- Track overall reading statistics.
- View completion percentage and progress bar.
- Validate reading progress inputs with specific error messages.

### 🎨 User Experience

- Responsive design for desktop, tablet, and mobile devices.
- Dark and light theme toggle.
- Save theme preference using localStorage.
- Loading, empty, and error states.
- Keyboard-accessible book details modal.
- Custom SVG favicon.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layouts |
| JavaScript (ES6+) | Application functionality |
| Open Library API | Book data retrieval |
| localStorage | Store reading-list data and theme preference |
| Git | Version control |
| GitHub | Source code management |
| GitHub Pages | Project deployment |

---

## 📁 Folder Structure

```text
pagenest/
│
├── index.html
├── favicon.svg
│
├── pages/
│   ├── explore.html
│   └── reading-list.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── api.js
│   ├── books.js
│   ├── reading-list.js
│   ├── storage.js
│   └── theme.js
│
├── screenshots/
│   ├── desktop-home.png
│   ├── desktop-explore.png
│   ├── desktop-reading-list.png
│   ├── tablet-home.png
│   ├── tablet-explore.png
│   ├── tablet-reading-list.png
│   ├── mobile-home.png
│   ├── mobile-explore.png
│   ├── mobile-reading-list.png
│   │
│   └── lighthouse/
│       ├── lighthouse-scores.png
│       ├── lighthouse-performance.png
│       ├── lighthouse-accessibility.png
│       └── lighthouse-report.html
│
├── .gitignore
├── README.md
├── TESTING.md
├── BUGS.md
└── TODO.md
```

---

## 🚀 How to Run the Project

### Prerequisites

- A modern web browser.
- Visual Studio Code or another code editor.
- Git (optional, for cloning the repository).
- Live Server extension in Visual Studio Code.

### Installation Steps

**1. Clone the repository**

```bash
git clone https://github.com/srithulasika/PageNest.git
```

**2. Navigate to the project directory**

```bash
cd PageNest
```

**3. Open the project in Visual Studio Code**

```bash
code .
```

**4. Run the application**

Open `index.html` using the Live Server extension.

**5. Explore PageNest**

The application will open in your browser. You can explore books, manage your reading list, and track your reading progress.

---

## 🔗 API Reference

PageNest uses the **Open Library Search API** to retrieve book information.

**API endpoint:**

[Open Library Search API](https://openlibrary.org/search.json)

The application uses available book information such as:

- Book title.
- Author name.
- First publication year.
- Book cover.
- Subject.
- Work key.

Book descriptions and additional details are retrieved when available.

**Note:** Book information depends on the availability and accuracy of data provided by Open Library.

---

## 💾 Data Storage

PageNest uses the browser's `localStorage` to save:

- Personal reading-list information.
- Reading statuses.
- Individual reading progress.
- Theme preference.

This allows users to retain their saved information when they revisit the application in the same browser.

Reading-list data and theme preferences are stored locally in the user's browser. They are not synchronised across different browsers or devices.

---

## 🧪 Testing

PageNest was tested manually to verify its functionality, usability, accessibility, error handling, and responsiveness.

A total of **17 test cases** were documented and passed.

Testing covered:

- Home page loading.
- Book data retrieval from the API.
- Search by title and author.
- No-results handling.
- Subject filtering.
- Pagination.
- Book details modal.
- API error handling.
- Adding and removing books.
- Reading status updates.
- Reading list filtering.
- Individual reading progress tracking.
- Validation of invalid reading progress values.
- Dark and light theme functionality.
- Keyboard accessibility.
- Responsive layouts at 360px, 768px, and 1200px.
- Favicon loading on all pages.

The live application was also verified on a physical mobile phone.

For detailed test cases and results, see [TESTING.md](TESTING.md).

---

## 🚦 Lighthouse Audit

PageNest was audited using Google Chrome Lighthouse.

| Category | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |

The initial audit identified a missing favicon resource that resulted in a 404 error.

To resolve the issue:

- Created a custom SVG favicon using the PageNest colour palette.
- Added the favicon reference to `index.html`.
- Added the correct relative favicon paths to `pages/explore.html` and `pages/reading-list.html`.
- Committed and pushed the changes to GitHub.

After fixing the issue, the Lighthouse audit was performed again, achieving a score of **100 in all three categories**.

Screenshots and the complete Lighthouse report are available in the `screenshots/lighthouse/` folder.

---

## 🐞 Bug Tracking

Identified bugs, their severity, fixes, and retesting results are documented in [BUGS.md](BUGS.md).

The application also handles Open Library data limitations, including unavailable book covers, missing descriptions, and searches without matching results.

---

## 🔮 Future Improvements

Possible enhancements for future versions:

- User authentication.
- Cloud-based reading-list synchronisation.
- Monthly reading goals.
- Reading reminders.
- Additional book discovery options.

---

## 📌 Project Status

**Version 1.0 – Core MVP features implemented, tested, and deployed.**

PageNest is a completed frontend web application deployed using GitHub Pages. Its core functionality, reading-list management, reading progress tracking, validation, accessibility, and responsive layouts have been implemented and manually tested.

The project demonstration video is also available in the Project Demonstration section above.

---

## 👩‍💻 Author

**Sri Thulasika**

- GitHub: [srithulasika](https://github.com/srithulasika)

---