# PageNest 📚

### Discover books. Organise your reading journey.

PageNest is a responsive book discovery and reading-list management web application designed for book lovers.

Explore books, search by title or author, filter by subject, view book details, and organise your personal reading collection into three categories: Want to Read, Currently Reading, and Completed.

## ✨ Features

- **Book Discovery:** Fetch and display books using the Open Library API.
- **Search Books:** Search for books by title or author.
- **Subject Filtering:** Filter books based on different subjects.
- **Book Details:** View available information about individual books.
- **Reading List Management:** Add and remove books from your personal reading list.
- **Reading Status:** Organise books into Want to Read, Currently Reading, and Completed.
- **Data Persistence:** Save reading-list information using browser localStorage.
- **Reading Statistics:** Track total books, reading categories, and completion percentage.
- **Responsive Design:** Enjoy a consistent experience across mobile, tablet, and desktop devices.

## 🎯 Problem Statement

Book lovers often struggle to discover books that match their interests and organise their reading lists. They may lose track of books they want to read, are currently reading, or have already completed.

PageNest provides a single platform to discover books and manage personal reading progress.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Open Library API
- Browser localStorage
- Git and GitHub

## 📁 Project Structure

```text
PageNest/
│
├── index.html
├── pages/
│   ├── explore.html
│   └── reading-list.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── api.js
│   ├── books.js
│   ├── storage.js
│   └── reading-list.js
│
├── images/
├── screenshots/
├── README.md
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser.
- Visual Studio Code (recommended).
- Live Server extension (recommended).

### Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/srithulasika/PageNest.git
   ```

2. Open the project folder in Visual Studio Code.

3. Open `index.html` using the Live Server extension.

4. Explore books and start managing your reading list!

## 📸 Screenshots

### Desktop View (1200px)

**Home Page**

![PageNest Desktop Home](screenshots/desktop-home.png)

**Explore Page**

![PageNest Desktop Explore](screenshots/desktop-explore.png)

**Reading List**

![PageNest Desktop Reading List](screenshots/desktop-reading-list.png)

### Tablet View (768px)

**Home Page**

![PageNest Tablet Home](screenshots/tablet-home.png)

**Explore Page**

![PageNest Tablet Explore](screenshots/tablet-explore.png)

**Reading List**

![PageNest Tablet Reading List](screenshots/tablet-reading-list.png)

### Mobile View (360px)

**Home Page**

![PageNest Mobile Home](screenshots/mobile-home.png)

**Explore Page**

![PageNest Mobile Explore](screenshots/mobile-explore.png)

**Reading List**

![PageNest Mobile Reading List](screenshots/mobile-reading-list.png)

## 💾 Data Storage

PageNest uses browser localStorage to save reading-list information.

Saved books and their reading statuses remain available after refreshing the page. The data is stored locally in the user's browser.

## 📚 API Reference

Book information is retrieved from the [Open Library API](https://openlibrary.org/developers/api).

## 📌 Project Status

**Core development and functional testing completed.**

GitHub Pages deployment is the remaining step.

## 👩‍💻 Author

**Sri Thulasika**

GitHub: [@srithulasika](https://github.com/srithulasika)

---

*PageNest – Discover books. Organise your reading journey.*